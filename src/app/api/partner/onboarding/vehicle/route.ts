import { auth } from "@/auth";
import connectDB from "@/lib/db";
import User from "@/models/user.model";

export const POST = async (req: Request) => {
  try {
    await connectDB();
    const session = await auth();
    if (!session || !session?.user) {
      return Response.json({ message: "Unauthorized" }, { status: 400 });
    }

    const user = await User.findOne({ email: session.user?.email }).select(
      "-password",
    );
    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }

    const { type, number, vehicleModel } = await req.json();
    if (!type || !number || !vehicleModel) {
      return Response.json(
        { message: "Missing required details" },
        { status: 400 },
      );
    }
    
  } catch (error) {}
};
