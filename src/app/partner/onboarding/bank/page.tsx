"use client";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle,
  CreditCard,
  Landmark,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const BankDetails = () => {
  const router = useRouter();

  const [accountHolder, setAccountHolder] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [upi, setUpi] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#0B0B0B] px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto w-full max-w-md"
      >
        {/* Header */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all hover:border-amber-400 hover:bg-amber-400 hover:text-black"
          >
            <ArrowLeft size={16} />
          </button>

          {/* Progress */}
          <div className="mb-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-widest text-amber-400">
                Partner Registration
              </span>
              <span className="text-[9px] font-medium text-gray-400">
                Step 3 of 3
              </span>
            </div>

            <div className="flex gap-1.5">
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
            </div>
          </div>

          <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Bank & <span className="text-amber-400">Payout Setup</span>
          </h1>

          <p className="mt-1 text-[11px] text-gray-400">
            Add your bank details to receive partner payouts.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-xl border border-white/10 bg-[#111111] p-3.5 shadow-2xl sm:p-4">
          <div className="mb-3">
            <h2 className="text-xs font-bold text-white">
              Bank Account Details
            </h2>
            <p className="mt-1 text-[9px] text-gray-500">
              Ensure the details match your bank records.
            </p>
          </div>

          <div className="space-y-3">
            {/* Account Holder */}
            <div>
              <label
                htmlFor="accountHolder"
                className="mb-1.5 block text-[10px] font-semibold text-gray-300"
              >
                Account Holder Name
              </label>

              <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0B0B0B] px-3 transition-all focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/10">
                <BadgeCheck size={15} className="shrink-0 text-amber-400" />
                <input
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  type="text"
                  id="accountHolder"
                  placeholder="As per bank records"
                  className="w-full bg-transparent py-2.5 text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Account Number */}
            <div>
              <label
                htmlFor="accountNumber"
                className="mb-1.5 block text-[10px] font-semibold text-gray-300"
              >
                Bank Account Number
              </label>

              <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0B0B0B] px-3 transition-all focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/10">
                <CreditCard size={15} className="shrink-0 text-amber-400" />
                <input
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  type="text"
                  inputMode="numeric"
                  id="accountNumber"
                  placeholder="Enter account number"
                  className="w-full bg-transparent py-2.5 text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* IFSC */}
            <div>
              <label
                htmlFor="ifsc"
                className="mb-1.5 block text-[10px] font-semibold text-gray-300"
              >
                IFSC Code
              </label>

              <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0B0B0B] px-3 transition-all focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/10">
                <Landmark size={15} className="shrink-0 text-amber-400" />
                <input
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value)}
                  type="text"
                  id="ifsc"
                  placeholder="e.g. HDFC0001234"
                  className="w-full bg-transparent py-2.5 text-xs uppercase text-white outline-none placeholder:normal-case placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="mobile"
                className="mb-1.5 block text-[10px] font-semibold text-gray-300"
              >
                Mobile Number
              </label>

              <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0B0B0B] px-3 transition-all focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/10">
                <Phone size={15} className="shrink-0 text-amber-400" />
                <input
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  type="tel"
                  inputMode="numeric"
                  id="mobile"
                  placeholder="10 digit mobile number"
                  className="w-full bg-transparent py-2.5 text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {/* UPI */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="upi"
                  className="text-[10px] font-semibold text-gray-300"
                >
                  UPI ID
                </label>
                <span className="text-[9px] text-gray-500">Optional</span>
              </div>

              <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0B0B0B] px-3 transition-all focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/10">
                <Wallet size={15} className="shrink-0 text-amber-400" />
                <input
                  value={upi}
                  onChange={(e) => setUpi(e.target.value)}
                  type="text"
                  id="upi"
                  placeholder="name@upi"
                  className="w-full bg-transparent py-2.5 text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-400/10 bg-amber-400/4 p-2.5">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-amber-400" />
            <p className="text-[9px] leading-relaxed text-gray-400">
              Your bank details are securely stored and verified before your
              first payout. Verification usually takes 24–48 hours.
            </p>
          </div>

          {/* Submit Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 py-2.5 text-xs font-bold text-black shadow-lg shadow-amber-400/10 transition-colors hover:bg-amber-300"
          >
            Complete Registration
            <CheckCircle size={14} />
          </motion.button>
        </div>

        {/* Footer */}
        <p className="mt-3 text-center text-[9px] text-gray-600">
          Secure partner registration powered by{" "}
          <span className="font-semibold text-gray-400">Veylo.</span>
        </p>
      </motion.div>
    </div>
  );
};

export default BankDetails;
