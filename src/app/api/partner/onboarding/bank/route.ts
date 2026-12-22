import { auth } from "@/auth";
import connectDB from "@/lib/db";
import PartnerBank from "@/models/partnerBank.model";
import User from "@/models/user.model";
import { NextRequest } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById(session.user.id);

    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    const { accountHolder, accountNumber, ifsc, upi, mobileNumber } =
      await req.json();

    if (!accountHolder || !accountNumber || !ifsc || !mobileNumber) {
      return Response.json(
        { message: "Send all bank details" },
        { status: 400 },
      );
    }

    let newUpi = upi.trim() ? upi.trim() : "";

    const partnerBank = await PartnerBank.findOneAndUpdate(
      { owner: user._id },
      {
        accountHolder,
        accountNumber,
        ifsc,
        upi: newUpi,
        status: "added",
      },
      { upsert: true, new: true },
    );

    user.mobileNumber = mobileNumber.trim();
    if (user.partnerOnBoardingSteps < 3) {
      user.partnerOnBoardingSteps = 3;
    }

    await user.save();

    return Response.json(
      { message: "Bank details added", partnerBank },
      { status: 201 },
    );
  } catch (error) {
    return Response.json(
      { message: "Bank details upload error" },
      { status: 500 },
    );
  }
};

export const GET = async (req: NextRequest) => {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById(session.user.id);

    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    const partnerData = await PartnerBank.findOne({ owner: user._id });

    if (!partnerData) {
      return Response.json(
        { message: "Partner bank details not found" },
        { status: 400 },
      );
    }

    return Response.json(
      { message: "Partner bank details fetched successfully", partnerData },
      { status: 200 },
    );
  } catch (error) {
    return Response.json(
      { message: "Partner bank details fetch error..." },
      { status: 500 },
    );
  }
};
