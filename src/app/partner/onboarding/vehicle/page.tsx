"use client";
import { ArrowLeft, Bike, Car, Package, Truck } from "lucide-react";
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

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="relative">
          <button onClick={() => router.back()} className="absolute">
            <ArrowLeft size={18} />
          </button>
          <p className="text-sm">Step 1 of 3</p>
          <h1 className="text-2xl">Vehicle Details</h1>
          <p className="text-sm">Add your vehicle information</p>
        </div>

        {/* form */}
        <div>
          {/* vehicl types */}
          <div>
            <p className="text-sm">Vehicle Type</p>
            <div>
              {VEHICLES.map((v, i) => {
                const Icon = v.icon;
                const active = vehicleType === v.id;
                return (
                  <motion.div
                    key={v.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setVehicleType(v.id)}
                  >
                    <div>
                      <Icon />
                    </div>
                    <div>
                      {v.label}
                    </div>
                    <p>{v.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
};

export default VehicleOnboarding;
