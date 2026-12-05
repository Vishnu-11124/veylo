import connectDB from "@/lib/db";
import sendMail from "@/lib/sendMail";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { randomInt } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { name, email, password } = await req.json();

    // 1. Validate required fields
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Please provide all required fields" },
        { status: 400 },
      );
    }

    // 2. Validate input types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid input data" },
        { status: 400 },
      );
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName) {
      return NextResponse.json(
        { message: "Name cannot be empty" },
        { status: 400 },
      );
    }

    // 3. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // 4. Validate password
    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters" },
        { status: 400 },
      );
    }

    await connectDB();

    // 5. Check whether the user already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser?.isEmailVerified) {
      return NextResponse.json(
        { message: "Email already exists!" },
        { status: 409 },
      );
    }

    // 6. Generate a secure 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // OTP expires after 5 minutes
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // 7. Hash password and OTP
    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedOtp = await bcrypt.hash(otp, 10);

    // 8. Create or update an unverified user
    if (existingUser) {
      existingUser.name = normalizedName;
      existingUser.password = hashedPassword;
      existingUser.otp = hashedOtp;
      existingUser.otpExpiresAt = otpExpiresAt;

      await existingUser.save();
    } else {
      await User.create({
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword,
        otp: hashedOtp,
        otpExpiresAt,
        isEmailVerified: false,
      });
    }

    // 9. Send OTP through Nodemailer
    await sendMail(
      normalizedEmail,
      "Your OTP Code for Email Verification",
      `
        <div>
          <h2>Email Verification</h2>
          <p>Your verification code is:</p>
          <h1>${otp}</h1>
          <p>This OTP expires in 5 minutes.</p>
        </div>
      `,
    );

    return NextResponse.json(
      {
        message: "OTP sent successfully. Please verify your email.",
      },
      { status: existingUser ? 200 : 201 },
    );
  } catch (error) {
    console.error("Register error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
};
