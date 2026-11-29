import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import connectDB from "./lib/db";
import User from "./models/user.model";
import bcrypt from "bcryptjs";
import Google from "next-auth/providers/google";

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
    Google,
  ],
  callbacks: {
    async jwt({ token, user }) {
      ((token.name = user.name),
        (token.id = user.id),
        (token.email = user.email),
        (token.role = user.role));

      return token;
    },

    async session({ token, session }) {
      if (session.user) {
        ((session.user.name = token.name),
          (session.user.id = token.id as string),
          (session.user.email = token.email as string),
          (session.user.role = token.role as string));
      }

      return session;
    },
  },
  pages: {
    signIn: "/signin",
    error: "/signin",
  },
  session: {
    strategy: "jwt",
    maxAge: 10 * 24 * 60 * 60,
  },
  secret: process.env.AUTH_SECRET,
});
