"use client";
import axios from "axios";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bike,
  Car,
  Loader2,
  Package,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const VEHICLES = [
  { id: "bike", label: "Bike", icon: Bike, desc: "2 wheeler" },
  { id: "auto", label: "Auto", icon: Car, desc: "3 wheeler ride" },
  { id: "car", label: "Car", icon: Car, desc: "4 wheeler ride" },
  { id: "loading", label: "Loading", icon: Package, desc: "small goods" },
  { id: "truck", label: "Truck", icon: Truck, desc: "Heavy transport" },
];

const VehicleOnboarding = () => {
  const router = useRouter();

  const [vehicleType, setVehicleType] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVehicle = async () => {
    setErrors("");

    if (!vehicleType || !vehicleNumber.trim() || !vehicleModel.trim()) {
      setErrors("Please fill in all vehicle details");
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post("/api/partner/onboarding/vehicle", {
        type: vehicleType,
        number: vehicleNumber.trim(),
        vehicleModel: vehicleModel.trim(),
      });

      if (data?.success) {
        router.push("/partner/onboarding/documents");
      } else {
        setErrors(data?.message ?? "Vehicle registration failed");
      }
    } catch (error: any) {
      setErrors(error?.response?.data?.message ?? "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0B0B] px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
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
                Step 1 of 3
              </span>
            </div>

            <div className="flex gap-1.5">
              <div className="h-1 flex-1 rounded-full bg-amber-400" />
              <div className="h-1 flex-1 rounded-full bg-white/10" />
              <div className="h-1 flex-1 rounded-full bg-white/10" />
            </div>
          </div>

          <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Vehicle <span className="text-amber-400">Details</span>
          </h1>

          <p className="mt-1 text-[11px] text-gray-400">
            Add your vehicle information to get started.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-xl border border-white/10 bg-[#111111] p-3.5 shadow-2xl sm:p-4">
          {/* Vehicle Types */}
          <div className="mb-4">
            <div className="mb-2.5">
              <h2 className="text-[11px] font-bold text-white">
                Select Vehicle Type
              </h2>
              <p className="mt-1 text-[9px] text-gray-500">
                Choose your vehicle category.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {VEHICLES.map((v) => {
                const Icon = v.icon;
                const active = vehicleType === v.id;

                return (
                  <motion.div
                    key={v.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setVehicleType(v.id)}
                    className={`relative flex min-h-22 cursor-pointer flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-all duration-200 ${
                      active
                        ? "border-amber-400 bg-amber-400/10"
                        : "border-white/10 bg-white/2 hover:border-white/30"
                    }`}
                  >
                    {active && (
                      <div className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
                    )}

                    <div
                      className={`mb-1.5 flex h-7 w-7 items-center justify-center rounded-md ${
                        active
                          ? "bg-amber-400 text-black"
                          : "bg-white/5 text-gray-400"
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.7} />
                    </div>

                    <h3
                      className={`text-[10px] font-bold ${
                        active ? "text-amber-400" : "text-white"
                      }`}
                    >
                      {v.label}
                    </h3>

                    <p className="mt-0.5 text-[8px] leading-tight text-gray-500">
                      {v.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="mb-3 h-px bg-white/10" />

          {/* Vehicle Information */}
          <div className="space-y-3">
            <div>
              <label
                htmlFor="vn"
                className="mb-1.5 block text-[11px] font-semibold text-gray-200"
              >
                Vehicle Number
              </label>

              <input
                value={vehicleNumber}
                onChange={(e) =>
                  setVehicleNumber(e.target.value.toLocaleUpperCase())
                }
                type="text"
                id="vn"
                placeholder="KL23CD5678"
                className="w-full rounded-lg border border-white/10 bg-[#0B0B0B] px-3 py-2 text-xs text-white outline-none transition-all placeholder:text-gray-600 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/10"
              />
            </div>

            <div>
              <label
                htmlFor="vm"
                className="mb-1.5 block text-[11px] font-semibold text-gray-200"
              >
                Vehicle Model
              </label>

              <input
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                type="text"
                id="vm"
                placeholder="e.g. Tata Ace"
                className="w-full rounded-lg border border-white/10 bg-[#0B0B0B] px-3 py-2 text-xs text-white outline-none transition-all placeholder:text-gray-600 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/10"
              />
            </div>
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

          {/* Continue Button */}
          <div className="mt-4">
            <motion.button
              onClick={handleVehicle}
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

        {/* Footer Note */}
        <p className="mt-3 text-center text-[9px] text-gray-600">
          Secure partner registration powered by{" "}
          <span className="font-semibold text-gray-400">Veylo.</span>
        </p>
      </motion.div>
    </div>
  );
};

export default VehicleOnboarding;
