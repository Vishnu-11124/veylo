import { auth } from "@/auth";
import connectDB from "@/lib/db";
import PartnerBank from "@/models/partnerBank.model";
import User from "@/models/user.model";
import { NextRequest } from "next/server";

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const ACCOUNT_NUMBER_REGEX = /^\d{9,18}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

export const POST = async (req: NextRequest) => {
  try {
    // 1. Authentication
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // 2. Find user
    const user = await User.findById(session.user.id);

    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    // 3. Get bank details
    const body = await req.json();

    const { accountHolder, accountNumber, ifsc, upi, mobileNumber } = body;

    // 4. Validate required fields
    if (
      typeof accountHolder !== "string" ||
      typeof accountNumber !== "string" ||
      typeof ifsc !== "string" ||
      typeof mobileNumber !== "string"
    ) {
      return Response.json(
        { message: "Please provide valid bank details" },
        { status: 400 },
      );
    }

    const holderName = accountHolder.trim();
    const bankAccountNumber = accountNumber.trim();
    const bankIfsc = ifsc.trim().toUpperCase();
    const mobile = mobileNumber.trim();

    const upiId = typeof upi === "string" ? upi.trim() : "";

    if (!holderName || !bankAccountNumber || !bankIfsc || !mobile) {
      return Response.json(
        { message: "All required bank details must be provided" },
        { status: 400 },
      );
    }

    // 5. Validate account holder
    if (holderName.length < 3 || holderName.length > 100) {
      return Response.json(
        { message: "Invalid account holder name" },
        { status: 400 },
      );
    }

    // 6. Validate account number
    if (!ACCOUNT_NUMBER_REGEX.test(bankAccountNumber)) {
      return Response.json(
        { message: "Invalid bank account number" },
        { status: 400 },
      );
    }

    // 7. Validate IFSC
    if (!IFSC_REGEX.test(bankIfsc)) {
      return Response.json({ message: "Invalid IFSC code" }, { status: 400 });
    }

    // 8. Validate mobile number (Indian 10-digit format)
    if (!MOBILE_REGEX.test(mobile)) {
      return Response.json(
        { message: "Invalid mobile number" },
        { status: 400 },
      );
    }

    // 9. Validate optional UPI
    if (upiId && !/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z0-9]{2,64}$/.test(upiId)) {
      return Response.json({ message: "Invalid UPI ID" }, { status: 400 });
    }

    // 10. Create or update bank details
    await PartnerBank.findOneAndUpdate(
      { owner: user._id },
      {
        $set: {
          accountHolder: holderName,
          accountNumber: bankAccountNumber,
          ifsc: bankIfsc,
          upi: upiId,
          status: "added",
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    // 11. Update user details and onboarding step
    user.mobileNumber = mobile;

    if (user.partnerOnBoardingSteps < 3) {
      user.partnerOnBoardingSteps = 3;
    }

    await user.save();

    // 12. Response
    return Response.json(
      {
        success: true,
        message: "Bank details added successfully",
        onboardingStep: user.partnerOnBoardingSteps,
        status: "added",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Bank details upload error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};

export const GET = async (req: NextRequest) => {
  try {
    // 1. Authentication
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // 2. Fetch partner bank details
    const partnerData = await PartnerBank.findOne({
      owner: session.user.id,
    }).select("-accountNumber");

    if (!partnerData) {
      return Response.json(
        { message: "Partner bank details not found" },
        { status: 404 },
      );
    }

    // 3. Return response
    return Response.json(
      {
        success: true,
        message: "Partner bank details fetched successfully",
        partnerData,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Partner bank details fetch error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};
