"use client";
import {
  Bike,
  Bus,
  Car,
  CarTaxiFront,
  ChevronLeft,
  ChevronRight,
  Truck,
} from "lucide-react";
import React, { useState } from "react";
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
  const [hovered, setHovered] = useState<Number>();
  return (
    <div>
      <div>
        <motion.div
          className="flex "
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div>
              <div className="h-px w-8 " />
              <span>Fleet</span>
            </div>
            <h2>
              Vehicles <br />
              <span className="relative inline-block">
                Categories
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left"
                />
              </span>
            </h2>
            <p>Choose the ride that fits your journey</p>
          </div>

          <div className="felx">
            <motion.div whileTap={{ scale: 0.88 }}>
              <ChevronLeft />
            </motion.div>
            <motion.div whileTap={{ scale: 0.88 }}>
              <ChevronRight />
            </motion.div>
          </div>
        </motion.div>

        <div className="relative">
          <div
            className="felx gap-5 overflow-x-auto scroll-smooth pb-4 px-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {VEHICLE_CATEGORIES.map((c, i) => {
              const isHovered = hovered === i;
              return <motion.div key={i}>
                
              </motion.div>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleSlider;
