"use client";

import React from "react";
import { motion } from "motion/react";
import { Bike, Car, Truck, ArrowRight } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";

type HeroSectionProps = {
  openAuth: () => void;
};

const HeroSection = ({ openAuth }: HeroSectionProps) => {
  const { userData } = useSelector((state: RootState) => state.user);
  const router = useRouter();
  const vehicles = [
    { icon: Bike, name: "Bikes" },
    { icon: Car, name: "Cars" },
    { icon: Truck, name: "Trucks" },
  ];

  const handleBooking = () => {
    userData ? router.push("/booking") : openAuth();
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/heroimage.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/30 to-black/80" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 py-6 text-center sm:px-6">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Book Your Ride.
          <span className="block text-amber-400">Explore Your World.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg"
        >
          Find the perfect vehicle for every journey. Book bikes, cars, and
          trucks with ease, convenience, and confidence.
        </motion.p>

        {/* Vehicle Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {vehicles.map(({ icon: Icon, name }) => (
            <div
              key={name}
              className="flex min-w-24 flex-col items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:border-amber-400/60 hover:bg-amber-400/10 sm:min-w-28 sm:px-6"
            >
              <Icon size={24} className="text-amber-400" />
              <span className="text-xs font-semibold sm:text-sm">{name}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBooking}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-400 sm:px-8 sm:py-3.5 sm:text-base"
        >
          Book Your Vehicle
          <ArrowRight size={18} />
        </motion.button>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-xs text-gray-400 sm:text-sm"
        >
          Simple booking. Comfortable journeys.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
