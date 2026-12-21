import { auth } from "@/auth";
import connectDB from "@/lib/db";
import User from "@/models/user.model";
import Vehicle from "@/models/vehicle.model";
import { NextRequest } from "next/server";

const VEHICLE_REGEX = /^[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{4}$/;

const VEHICLE_TYPES = ["bike", "car", "loading", "truck", "auto"];

export const POST = async (req: Request) => {
  try {
    // Authentication
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // Request body
    const { type, number, vehicleModel } = await req.json();

    // Input validation
    if (
      typeof type !== "string" ||
      typeof number !== "string" ||
      typeof vehicleModel !== "string" ||
      !type ||
      !number.trim() ||
      !vehicleModel.trim()
    ) {
      return Response.json(
        { message: "Missing or invalid required details" },
        { status: 400 },
      );
    }

    // Vehicle type validation
    if (!VEHICLE_TYPES.includes(type)) {
      return Response.json(
        { message: "Invalid vehicle type" },
        { status: 400 },
      );
    }

    // Find user
    const user = await User.findById(session.user.id);

    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    // Normalize values
    const vehicleNumber = number.trim().toUpperCase();
    const model = vehicleModel.trim();

    // Vehicle number validation
    if (!VEHICLE_REGEX.test(vehicleNumber)) {
      return Response.json(
        { message: "Invalid vehicle number format" },
        { status: 400 },
      );
    }

    // Duplicate check
    const duplicate = await Vehicle.findOne({
      number: vehicleNumber,
    });

    if (duplicate) {
      return Response.json(
        { message: "Vehicle number already exists" },
        { status: 409 },
      );
    }

    // Create vehicle
    const vehicle = await Vehicle.create({
      owner: user._id,
      type,
      number: vehicleNumber,
      vehicleModel: model,
    });

    // Update onboarding progress
    if (user.partnerOnBoardingSteps < 1) {
      user.partnerOnBoardingSteps = 1;
      await user.save();
    }

    return Response.json(
      {
        success: true,
        message: "Vehicle registered successfully",
        vehicle,
        partnerOnBoardingSteps: user.partnerOnBoardingSteps,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    console.error("Vehicle registration error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};

export const GET = async () => {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const vehicles = await Vehicle.findOne({
      owner: session.user.id,
    });

    if (vehicles.length === 0) {
      return Response.json({ message: "No vehicles found" }, { status: 404 });
    }

    return Response.json(
      {
        success: true,
        message: "Vehicle details fetched successfully",
        vehicles,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Vehicle fetching error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};
