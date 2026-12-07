import mongoose, { Document, Schema } from "mongoose";

export interface UserSchemaInfo extends Document {
  name: string;
  email: string;
  password?: string;
  isEmailVerified?: Boolean;
  otp?: string;
  otpExpiresAt?: Date;
  role: "user" | "partner" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserSchemaInfo>(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
    },
    password: {
      type: String,
      trim: true,
      minlength: 8,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
    },
    otpExpiresAt: {
      type: Date,
    },
    role: {
      type: "string",
      default: "user",
      enum: ["user", "partner", "admin"],
    },
  },
  {
    timestamps: true,
  },
);

const User =
  mongoose.models.User || mongoose.model<UserSchemaInfo>("User", userSchema);

export default User;
