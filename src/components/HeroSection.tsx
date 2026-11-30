"use client";

import React from "react";
import { motion } from "motion/react";
import { Bike, Car, Truck, ArrowRight, ShieldCheck } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/heroimage.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/30 to-black/80" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        {/* Badge
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2 text-sm font-medium text-amber-300 backdrop-blur-md"
        >
          <ShieldCheck size={17} />
          Your Journey, Your Choice
        </motion.div> */}

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Book Your Ride.
          <span className="block text-amber-400">Explore Your World.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg"
        >
          Find the perfect vehicle for every journey. Book bikes, cars, and
          trucks with ease, convenience, and confidence.
        </motion.p>

        {/* Vehicle Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {[
            { icon: Bike, name: "Bikes" },
            { icon: Car, name: "Cars" },
            { icon: Truck, name: "Trucks" },
          ].map((vehicle) => (
            <div
              key={vehicle.name}
              className="flex min-w-28 flex-col items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-7 py-5 text-white backdrop-blur-md transition-all duration-300 hover:border-amber-400/60 hover:bg-amber-400/10"
            >
              <vehicle.icon size={32} className="text-amber-400" />
              <span className="text-sm font-semibold">{vehicle.name}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.a
          href="/vehicles"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-amber-500 px-8 py-4 text-base font-bold text-black shadow-lg shadow-amber-500/20 transition-colors hover:bg-amber-400"
        >
          Book Your Vehicle
          <ArrowRight size={20} />
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-5 text-sm text-gray-400"
        >
          Simple booking. Comfortable journeys.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
