import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import connectDB from "./lib/db";
import User from "./models/user.model";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "johndoe@gmail.com",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
        },
      },

      authorize: async (Credentials) => {
        const email =
          typeof Credentials.email === "string" ? Credentials.email : "";
        const password =
          typeof Credentials.password === "string" ? Credentials.password : "";

        if (!email || !password) {
          throw new Error("Missing credentials");
        }

        await connectDB();

        const existingUser = await User.findOne({ email });
        if (!existingUser) {
          throw new Error("User doesn't exist!");
        }

        const isPasswordValid = await bcrypt.compare(
          password,
          existingUser.password,
        );
        if (!isPasswordValid) {
          throw new Error("Wrong password!");
        }

        return {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        };
      },
    }),
  ],
  callbacks: {
    
  }
});
