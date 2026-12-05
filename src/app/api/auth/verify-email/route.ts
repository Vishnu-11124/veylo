import connectDB from "@/lib/db";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const { email, otp } = await req.json();

    // 1. Validate required fields
    if (!email || !otp) {
      return NextResponse.json(
        { message: "Provide all the required data" },
        { status: 400 },
      );
    }

    // 2. Validate input types
    if (typeof email !== "string" || typeof otp !== "string") {
      return NextResponse.json(
        { message: "Invalid input data" },
        { status: 400 },
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedOtp = otp.trim();

    // 3. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // 4. Validate OTP format
    if (!/^\d{6}$/.test(normalizedOtp)) {
      return NextResponse.json(
        { message: "Please enter a valid 6-digit OTP" },
        { status: 400 },
      );
    }

    await connectDB();

    // 5. Find user
    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found. Please register first." },
        { status: 404 },
      );
    }

    // 6. Check email verification
    if (user.isEmailVerified) {
      return NextResponse.json(
        { message: "Email is already verified" },
        { status: 409 },
      );
    }

    // 7. Check OTP existence
    if (!user.otp || !user.otpExpiresAt) {
      return NextResponse.json(
        { message: "OTP not found. Please request a new OTP." },
        { status: 400 },
      );
    }

    // 8. Check OTP expiration
    if (user.otpExpiresAt <= new Date()) {
      return NextResponse.json(
        { message: "OTP has expired. Please request a new OTP." },
        { status: 400 },
      );
    }

    // 9. Compare OTP
    const otpVerified = await bcrypt.compare(normalizedOtp, user.otp);

    if (!otpVerified) {
      return NextResponse.json(
        { message: "Invalid OTP. Please try again." },
        { status: 400 },
      );
    }

    // 10. Update user
    user.isEmailVerified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;

    await user.save();

    return NextResponse.json(
      { message: "Email verified successfully. Registration completed!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Verify email error:", error);

    return NextResponse.json(
      { message: "An error occurred while verifying the email" },
      { status: 500 },
    );
  }
};
