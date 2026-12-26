"use client";
import axios from "axios";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  FileCheck,
  FileText,
  Loader2,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Tdocs = "aadhar" | "license" | "rc";

const Documents = () => {
  const router = useRouter();

  const [docs, setDocs] = useState<Record<Tdocs, File | null>>({
    aadhar: null,
    license: null,
    rc: null,
  });
  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (doc: Tdocs, file: File | null) => {
    if (!file) return;
    setDocs((p) => ({ ...p, [doc]: file }));
  };

  const handleDocuments = async () => {
    setLoading(true);
    setErrors("");
    try {
      const formdata = new FormData();
      if (!docs.aadhar || !docs.license || !docs.rc) {
        setErrors("All documents are required");
        setLoading(false);
        return null;
      }

      formdata.append("aadhar", docs.aadhar);
      formdata.append("license", docs.license);
      formdata.append("rc", docs.rc);

      const { data } = await axios.post(
        "/api/partner/onboarding/documents",
        formdata,
      );

      if (data?.success) {
        router.push("/partner/onboarding/bank");
        setLoading(false);
      } else {
        setLoading(false);
      }
    } catch (error: any) {
      setErrors(error?.response?.data?.message ?? "Something went wrong!");
      setLoading(false);
    }
  };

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
                Step 2 of 3
              </span>
            </div>

            <div className="flex gap-1.5">
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
              <div className="h-1 flex-1 rounded-full bg-white/10" />
            </div>
          </div>

          <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Vehicle <span className="text-amber-400">Documents</span>
          </h1>

          <p className="mt-1 text-[11px] text-gray-400">
            Upload the required documents for verification.
          </p>
        </div>

        {/* Upload Card */}
        <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#111111] p-3.5 shadow-2xl sm:p-4">
          {/* Aadhaar / ID Proof */}
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Personal Verification
            </p>

            <motion.label
              whileHover={{ borderColor: "rgba(251,191,36,0.5)" }}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-white/15 bg-white/2 p-3 transition-all hover:bg-amber-400/3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400">
                  <FileCheck size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    Aadhaar / ID Proof
                  </p>
                  <p className="mt-0.5 text-[9px] text-gray-500">
                    Government-issued identity proof
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-semibold text-gray-300">
                Upload
                <UploadCloud size={14} className="text-amber-400" />
              </div>

              <input
                onChange={(e) =>
                  handleImage("aadhar", e.target?.files?.[0] || null)
                }
                type="file"
                accept="image/*,.pdf"
                className="hidden"
              />
            </motion.label>
          </div>

          {/* Driving License */}
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Driver Verification
            </p>

            <motion.label
              whileHover={{ borderColor: "rgba(251,191,36,0.5)" }}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-white/15 bg-white/2 p-3 transition-all hover:bg-amber-400/3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400">
                  <CreditCard size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    Driving License
                  </p>
                  <p className="mt-0.5 text-[9px] text-gray-500">
                    Valid driving license
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-semibold text-gray-300">
                Upload
                <UploadCloud size={14} className="text-amber-400" />
              </div>

              <input
                onChange={(e) =>
                  handleImage("license", e.target?.files?.[0] || null)
                }
                type="file"
                accept="image/*,.pdf"
                className="hidden"
              />
            </motion.label>
          </div>

          {/* Vehicle RC */}
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Vehicle Verification
            </p>

            <motion.label
              whileHover={{ borderColor: "rgba(251,191,36,0.5)" }}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-white/15 bg-white/2 p-3 transition-all hover:bg-amber-400/3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400">
                  <FileText size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Vehicle RC</p>
                  <p className="mt-0.5 text-[9px] text-gray-500">
                    Registration certificate
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-semibold text-gray-300">
                Upload
                <UploadCloud size={14} className="text-amber-400" />
              </div>

              <input
                onChange={(e) =>
                  handleImage("rc", e.target?.files?.[0] || null)
                }
                type="file"
                accept="image/*,.pdf"
                className="hidden"
              />
            </motion.label>
          </div>

          {errors && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="m-3 flex items-start gap-2.5 rounded-lg border border-red-500/20 bg-red-500/6 px-3 py-2.5"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-400" />

              <p className="text-[11px] leading-relaxed text-red-300">
                {errors}
              </p>
            </motion.div>
          )}

          {/* Security Notice */}
          <div className="flex items-start gap-2 rounded-lg border border-amber-400/10 bg-amber-400/4 p-2.5">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-amber-400" />
            <p className="text-[9px] leading-relaxed text-gray-400">
              Your documents are securely stored and manually verified by our
              team. Your information will not be shared with third parties.
            </p>
          </div>

          {/* Continue */}
          <div className="mt-4">
            <motion.button
              onClick={handleDocuments}
              type="button"
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.97 } : {}}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 py-2.5 text-xs font-bold text-black shadow-lg shadow-amber-400/10 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-amber-400"
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight size={14} />
                </>
              )}
            </motion.button>
          </div>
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

export default Documents;
