import { auth } from "@/auth";
import uploadOnCloudinary from "@/lib/cloudinary";
import connectDB from "@/lib/db";
import PartnerDocs from "@/models/partnerDocs.model";
import User from "@/models/user.model";
import { NextRequest } from "next/server";

const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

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

    // 3. Get documents from FormData
    const formData = await req.formData();

    const aadhar = formData.get("aadhar");
    const license = formData.get("license");
    const rc = formData.get("rc");

    // 4. Validate uploaded files
    if (
      !(aadhar instanceof File) ||
      !(license instanceof File) ||
      !(rc instanceof File)
    ) {
      return Response.json(
        { message: "All documents are required" },
        { status: 400 },
      );
    }

    const documents = [aadhar, license, rc];

    for (const file of documents) {
      if (file.size === 0) {
        return Response.json(
          { message: "Uploaded files cannot be empty" },
          { status: 400 },
        );
      }

      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        return Response.json(
          { message: "Only JPG, PNG and PDF files are allowed" },
          { status: 400 },
        );
      }

      if (file.size > MAX_FILE_SIZE) {
        return Response.json(
          { message: "Each document must be smaller than 5 MB" },
          { status: 400 },
        );
      }
    }

    // 5. Upload documents to Cloudinary
    const aadharUrl = await uploadOnCloudinary(aadhar);

    if (!aadharUrl) {
      return Response.json(
        { message: "Aadhar upload failed" },
        { status: 500 },
      );
    }

    const licenseUrl = await uploadOnCloudinary(license);

    if (!licenseUrl) {
      return Response.json(
        { message: "License upload failed" },
        { status: 500 },
      );
    }

    const rcUrl = await uploadOnCloudinary(rc);

    if (!rcUrl) {
      return Response.json({ message: "RC upload failed" }, { status: 500 });
    }

    // 6. Prepare update payload
    const updatePayload = {
      aadharUrl,
      licenseUrl,
      rcUrl,
      status: "pending" as const,
      rejectionReason: "",
    };

    // 7. Create or update partner documents
    let documentsDetails = await PartnerDocs.findOneAndUpdate(
      { owner: user._id },
      { $set: updatePayload },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    // 8. Update onboarding step
    if (user.partnerOnBoardingSteps < 2) {
      user.partnerOnBoardingSteps = 2;
      await user.save();
    }

    // 9. Send response
    return Response.json(
      {
        success: true,
        documentsDetails,
        message: "Partner documents uploaded successfully",
        onboardingStep: user.partnerOnBoardingSteps,
        status: "pending",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Partner documents upload error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};
