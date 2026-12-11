"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Lock, Mail, User, X } from "lucide-react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { signIn, useSession } from "next-auth/react";

type AuthModelPropType = {
  open: boolean;
  onClose: () => void;
};

interface UserInfo {
  name?: string;
  email: string;
  password: string;
}

type AuthModelStateType = "signIn" | "signUp" | "otp";

const AuthModel = ({ open, onClose }: AuthModelPropType) => {
  const [state, setState] = useState<AuthModelStateType>("signIn");
  const [submitError, setSubmitError] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm<UserInfo>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    shouldUnregister: false,
  });

  const { data } = useSession();
  // console.log("session:", data);

  const handleOtpChange = (index: number, value: string) => {
    // Allow only numbers
    if (!/^\d*$/.test(value)) return;

    const digit = value.slice(-1);

    const updated = [...otp];
    updated[index] = digit;
    setOtp(updated);

    // Automatically focus the next input
    if (digit && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updated = Array(6).fill("");

    pastedValue.split("").forEach((digit, index) => {
      updated[index] = digit;
    });

    setOtp(updated);

    const nextIndex = Math.min(pastedValue.length, 5);
    document.getElementById(`otp-${nextIndex}`)?.focus();
  };

  // Add your authentication logic here
  const submitUser = async (data: UserInfo) => {
    try {
      if (state === "signIn") {
        const response = await signIn("credentials", {
          email: data.email,
          password: data.password,
          redirect: false,
        });
        console.log(response);
      } else {
        const response = await axios.post("/api/auth/register", {
          name: data.name,
          email: data.email,
          password: data.password,
        });

        setEmail(data.email);
        setState("otp");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Registration failed:", error.response?.data);
        setSubmitError(
          error.response?.data.message ||
            "An error occurred during registration.",
        );
      } else {
        console.error(error);
      }
    }
  };

  const verifyEmail = async () => {
    try {
      const response = await axios.post("/api/auth/verify-email", {
        email,
        otp: otp.join(""),
      });
      setState("signIn");
      setOtp(["", "", "", "", "", ""]);
      setEmail("");
      console.log(response.data);
    } catch (error) {}
  };

  const switchState = () => {
    setState((prev) => (prev === "signIn" ? "signUp" : "signIn"));
    clearErrors();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl shadow-black/50 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close authentication modal"
              className="absolute right-5 top-5 rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                Veylo<span className="text-amber-500">.</span>
              </h1>

              <h2 className="mt-5 text-xl font-bold text-white">
                {state === "signIn" ? "Welcome Back" : "Create Your Account"}
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                {state === "signIn"
                  ? "Sign in to continue your journey with Veylo."
                  : "Join Veylo and find your perfect ride."}
              </p>
            </div>
            {(state === "signIn" || state === "signUp") && (
              <>
                {/* Form */}
                <form onSubmit={handleSubmit(submitUser)} className="space-y-5">
                  {/* Name */}
                  {state === "signUp" && (
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-300">
                        Full Name
                      </label>

                      <div className="relative">
                        <User
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                          type="text"
                          placeholder="Enter your name"
                          autoComplete="name"
                          {...register("name", {
                            required: "Name is required",
                            minLength: {
                              value: 2,
                              message:
                                "Name must contain at least 2 characters",
                            },
                          })}
                          className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-amber-500 focus:bg-white/[0.07]"
                        />
                      </div>

                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <input
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value:
                              /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: "Please enter a valid email address",
                          },
                        })}
                        className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-amber-500 focus:bg-white/[0.07]"
                      />
                    </div>

                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                      Password
                    </label>

                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <input
                        type="password"
                        placeholder="Enter your password"
                        autoComplete={
                          state === "signIn"
                            ? "current-password"
                            : "new-password"
                        }
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                        className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-amber-500 focus:bg-white/[0.07]"
                      />
                    </div>

                    {errors.password && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p className="mt-3 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-400">
                      {submitError}
                    </p>
                  )}

                  {/* Forgot Password */}
                  {/* {state === "signIn" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-xs font-medium text-amber-500 transition-colors hover:text-amber-400"
                  >
                    Forgot Password?
                  </button>
                </div>
              )} */}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/10 transition-colors hover:bg-amber-400"
                  >
                    {state === "signIn" ? "Sign In" : "Send OTP"}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="my-6 flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-xs text-gray-500">OR</span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                {/* Switch Auth Mode */}
                <p className="text-center text-sm text-gray-400">
                  {state === "signIn"
                    ? "Don't have an account?"
                    : "Already have an account?"}

                  <button
                    type="button"
                    onClick={switchState}
                    className="ml-1.5 font-semibold text-amber-500 transition-colors hover:text-amber-400"
                  >
                    {state === "signIn" ? "Sign Up" : "Sign In"}
                  </button>
                </p>
              </>
            )}

            {state === "otp" && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full"
              >
                {/* Header */}
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10">
                    <Mail className="h-7 w-7 text-amber-400" />
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    Verify Your Email
                  </h2>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
                    We've sent a verification code to your email address. Enter
                    the 6-digit code below to continue.
                  </p>
                </div>

                {/* OTP Inputs */}
                <div className="mb-7 flex justify-center gap-2 sm:gap-3">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      value={digit}
                      maxLength={1}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      onPaste={handleOtpPaste}
                      className="h-12 w-10 rounded-xl border border-white/10 bg-white/5 text-center text-xl font-bold text-white outline-none transition-all duration-200 focus:border-amber-400 focus:bg-amber-400/10 focus:ring-2 focus:ring-amber-400/20 sm:h-14 sm:w-12"
                    />
                  ))}
                </div>

                {/* Verify Button */}
                <button
                  onClick={verifyEmail}
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/10 transition-all duration-300 hover:bg-amber-400 active:scale-[0.98]"
                >
                  Verify & Create Account
                  <ArrowRight size={18} />
                </button>

                {/* Resend OTP */}
                <p className="mt-6 text-center text-sm text-gray-400">
                  Didn't receive the code?{" "}
                  <button
                    type="button"
                    className="font-semibold text-amber-400 transition-colors hover:text-amber-300"
                  >
                    Resend Code
                  </button>
                </p>
              </motion.div>
            )}

            {/* Footer */}
            <p className="mt-7 text-center text-[11px] leading-relaxed text-gray-500">
              By continuing, you agree to Veylo's Terms of Service and Privacy
              Policy.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModel;
