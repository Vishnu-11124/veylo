"use client";
import React from "react";
import { motion } from "motion/react";
import { Car, ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa6";

const Footer = () => {
  const currentYear = 2026;

  const footerLinks = [
    {
      title: "Explore",
      links: [
        { name: "Home", href: "/" },
        { name: "Booking", href: "/booking" },
        { name: "About Us", href: "/about" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Our Vehicles",
      links: [
        { name: "Cars", href: "/booking" },
        { name: "Bikes", href: "/booking" },
        { name: "SUVs", href: "/booking" },
        { name: "Trucks", href: "/booking" },
      ],
    },
  ];

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#0B0B0B] px-5 pt-16 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Main Footer */}
          <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {/* Brand */}
            <div>
              <a href="/" className="inline-flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-black">
                  <Car size={21} strokeWidth={2.2} />
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                  Veylo<span className="text-amber-400">.</span>
                </h2>
              </a>

              <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
                Your journey, your choice. Discover and book the perfect ride
                for every destination with Veylo.
              </p>

              {/* Social Links */}
              <div className="mt-6 flex items-center gap-3">
                {[FaInstagram, FaFacebook, FaTwitter].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ y: -4, color: "#FBBF24" }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors hover:border-amber-400/50"
                    aria-label="Social media"
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
                  {section.title}
                </h3>

                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-gray-400 transition-colors duration-200 hover:text-amber-400"
                      >
                        {link.name}
                        <ArrowUpRight
                          size={13}
                          className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
                Get in Touch
              </h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-amber-400"
                  />
                  <span className="text-sm leading-relaxed text-gray-400">
                    Kerala, India
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <Mail size={18} className="shrink-0 text-amber-400" />
                  <a
                    href="mailto:veylo.rider@gmail.com"
                    className="text-sm text-gray-400 transition-colors hover:text-amber-400"
                  >
                    veylo.rider@gmail.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Phone size={18} className="shrink-0 text-amber-400" />
                  <a
                    href="tel:+910000000000"
                    className="text-sm text-gray-400 transition-colors hover:text-amber-400"
                  >
                    Contact Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
            <p className="text-center text-xs text-gray-500 sm:text-left">
              © {currentYear}{" "}
              <span className="font-semibold text-gray-300">Veylo.</span> All
              rights reserved.
            </p>

            <p className="text-xs text-gray-500">
              Made with <span className="text-amber-400">♥</span> for better
              journeys.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
