"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import AuthModel from "./AuthModel";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Booking", href: "/booking" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        exit={{ y: -60, opacity: 0 }}
        className="absolute top-0 z-50 w-full"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight text-white"
          >
            Veylo<span className="text-amber-400">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-amber-400"
                      : "text-white/80 hover:text-amber-400"
                  }`}
                >
                  {item.name}

                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-amber-400"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Login */}

          <motion.button
            type="button"
            onClick={() => setAuthOpen(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-2 text-sm font-semibold text-black shadow-md shadow-amber-500/15 transition-colors duration-300 hover:bg-amber-400"
          >
            Login
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-lg border border-white/20 bg-white/10 p-2 text-white backdrop-blur-md transition-colors hover:bg-white/20 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full w-full px-5 md:hidden"
            >
              <div className="rounded-2xl border border-white/15 bg-black/90 p-5 shadow-xl backdrop-blur-xl">
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-amber-400/10 text-amber-400"
                            : "text-white/80 hover:bg-white/10 hover:text-amber-400"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}

                  <button
                    onClick={() => {
                      (setMenuOpen(false), setAuthOpen(true));
                    }}
                    className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400"
                  >
                    Login
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <AuthModel open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
};

export default Navbar;
