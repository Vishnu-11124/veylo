import connectDB from "@/lib/db";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { email, otp } = await req.json();

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedOtp = otp.trim();

    if (!normalizedEmail) {
      return NextResponse.json(
        { message: "Email cannot be empty" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    await connectDB();
    const user = await User.findOne({ email: normalizedEmail });
    if (user && user.isEmailVerified) {
      return NextResponse.json(
        { message: "Email is already verified" },
        { status: 400 },
      );
    }

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const otpVerified = await bcrypt.compare(normalizedOtp, user.otp || "");
    if (!otpVerified) {
      return NextResponse.json({ message: "Invalid OTP" }, { status: 400 });
    }

    user.isEmailVerified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    await user.save();
  } catch (error) {
    return NextResponse.json(
      { message: "An error occurred while verifying the email" },
      { status: 500 },
    );
  }
};
