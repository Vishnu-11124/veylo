import { auth } from "@/auth";
import connectDB from "@/lib/db";
import Vehicle from "@/models/vehicle.model";

const VEHICLE_REGEX = /^[A-Z]{2}\d{1,2}[A-Z]{1,3}\d{4}$/;

export const PATCH = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return Response.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const { id } = await params;
    const { type, number, vehicleModel } = await req.json();

    const vehicle = await Vehicle.findOne({
      _id: id,
      owner: session.user.id,
    });

    if (!vehicle) {
      return Response.json({ message: "Vehicle not found" }, { status: 404 });
    }

    const vehicleNumber = number.trim().toUpperCase();

    if (!VEHICLE_REGEX.test(vehicleNumber)) {
      return Response.json(
        { message: "Invalid vehicle number format" },
        { status: 400 },
      );
    }

    const duplicate = await Vehicle.findOne({
      number: vehicleNumber,
      _id: { $ne: id },
    });

    if (duplicate) {
      return Response.json(
        { message: "Vehicle number already exists" },
        { status: 409 },
      );
    }

    vehicle.type = type;
    vehicle.number = vehicleNumber;
    vehicle.vehicleModel = vehicleModel.trim();

    // Require admin approval again after editing
    vehicle.status = "pending";
    vehicle.isActive = false;
    vehicle.rejectionReason = undefined;

    await vehicle.save();

    return Response.json({
      success: true,
      message: "Vehicle updated successfully",
      vehicle,
    });
  } catch (error) {
    console.error("Vehicle update error:", error);

    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
};
