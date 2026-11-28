import mongoose, { Document, Schema } from "mongoose";

interface UserSchemaInfo extends Document {
  name: string;
  email: string;
  password?: string;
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
  },
  {
    timestamps: true,
  },
);

const User =
  mongoose.models.User || mongoose.model<UserSchemaInfo>("User", userSchema);

export default User;
