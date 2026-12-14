"use client";
import {
  Bike,
  Bus,
  Car,
  CarTaxiFront,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Truck,
} from "lucide-react";
import React, { useRef, useState } from "react";
import { motion } from "motion/react";

const VEHICLE_CATEGORIES = [
  {
    title: "All Vehicles",
    desc: "Browse the full fleet",
    Icon: CarTaxiFront,
    tag: "Popular",
  },
  {
    title: "Bikes",
    desc: "Fast & affordable rides",
    Icon: Bike,
    tag: "Quick",
  },
  {
    title: "Cars",
    desc: "Comfortable city travel",
    Icon: Car,
    tag: "Comfort",
  },
  {
    title: "SUVs",
    desc: "Premium & spacious",
    Icon: Car,
    tag: "Premium",
  },
  {
    title: "Vans",
    desc: "Family & group transport",
    Icon: Bus,
    tag: "Family",
  },
  {
    title: "Trucks",
    desc: "Heavy & commercial transport",
    Icon: Truck,
    tag: "Cargo",
  },
];

const VehicleSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const scrollCard = (dir: "left" | "right") => {
    if (!sliderRef.current) return;

    sliderRef.current?.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="overflow-hidden bg-[#0B0B0B] px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-7 bg-amber-400" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-400">
                Fleet
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              Vehicles
              <br />
              <span className="relative inline-block text-amber-400">
                Categories
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-amber-400/40"
                />
              </span>
            </h2>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
              Choose the perfect ride for your next journey. Find the vehicle
              that matches your style and travel needs.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scrollCard("left")}
              aria-label="Previous vehicles"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-black"
            >
              <ChevronLeft size={18} />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scrollCard("right")}
              aria-label="Next vehicles"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-black"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Vehicle Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-1 pb-5"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {VEHICLE_CATEGORIES.map((c, i) => {
              const isHovered = hovered === i;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.1 + i * 0.08,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                  whileHover={{ y: -5 }}
                  className="w-[185px] shrink-0 snap-start sm:w-[205px] lg:w-[220px]"
                >
                  <motion.div
                    animate={{
                      backgroundColor: isHovered ? "#19160F" : "#111111",
                      borderColor: isHovered ? "#D97706" : "#292929",
                      boxShadow: isHovered
                        ? "0px 12px 30px rgba(245,158,11,0.10)"
                        : "0px 0px 0px rgba(0,0,0,0)",
                    }}
                    transition={{ duration: 0.25 }}
                    className="relative h-full min-h-[195px] overflow-hidden rounded-xl border p-4"
                  >
                    {/* Decorative Background */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-amber-400/5 blur-3xl" />

                    {/* Tag */}
                    <motion.div
                      animate={{
                        backgroundColor: isHovered
                          ? "rgba(245,158,11,0.15)"
                          : "rgba(255,255,255,0.05)",
                        color: isHovered ? "#FBBF24" : "#A3A3A3",
                      }}
                      className="relative inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2 py-1 text-[8px] font-bold uppercase tracking-wider"
                    >
                      <Sparkles size={9} />
                      {c.tag}
                    </motion.div>

                    {/* Vehicle Icon */}
                    <div className="relative my-4 flex items-center justify-center">
                      <motion.div
                        animate={{
                          backgroundColor: isHovered
                            ? "rgba(245,158,11,0.12)"
                            : "rgba(255,255,255,0.04)",
                          borderColor: isHovered
                            ? "rgba(245,158,11,0.35)"
                            : "rgba(255,255,255,0.08)",
                        }}
                        className="flex h-14 w-14 items-center justify-center rounded-xl border"
                      >
                        <motion.div
                          animate={{
                            color: isHovered ? "#FBBF24" : "#D4D4D4",
                            scale: isHovered ? 1.1 : 1,
                          }}
                          transition={{ duration: 0.25 }}
                        >
                          <c.Icon size={24} strokeWidth={1.5} />
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <motion.h3
                      animate={{
                        color: isHovered ? "#FBBF24" : "#FFFFFF",
                      }}
                      className="relative text-base font-bold tracking-tight"
                    >
                      {c.title}
                    </motion.h3>

                    <p className="relative mt-1 text-[11px] leading-relaxed text-gray-400">
                      {c.desc}
                    </p>

                    {/* Bottom Accent */}
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width: isHovered ? "100%" : "0%",
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-amber-400"
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleSlider;
