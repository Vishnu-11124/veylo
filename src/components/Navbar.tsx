"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut, ChevronDown, Car, ChevronRight } from "lucide-react";
import AuthModel from "./AuthModel";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { signOut } from "next-auth/react";
import { setUserData } from "@/redux/userSlice";

const Navbar = () => {
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { userData } = useSelector((state: RootState) => state.user);

  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Booking", href: "/booking" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogout = async () => {
    await signOut({ redirect: false });
    dispatch(setUserData(null));
    setProfileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute top-0 z-50 w-full"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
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
                  className={`relative py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ${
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

          {/* Desktop Actions */}
          <div className="relative hidden md:block">
            {userData ? (
              <div className="relative">
                {/* Profile Button */}
                <motion.button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/40 bg-amber-500 text-lg font-bold text-black shadow-lg shadow-amber-500/10 transition-colors hover:bg-amber-400"
                >
                  {userData.name.charAt(0).toUpperCase()}
                </motion.button>

                {/* Profile Dropdown */}
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-14 w-64 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[#111111]/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
                    >
                      {/* User Details */}
                      <div className="border-b border-white/10 px-4 py-3">
                        <p className="truncate text-sm font-semibold text-white">
                          {userData.name}
                        </p>
                        <p className="mt-1 text-xs font-medium capitalize text-amber-400">
                          {userData.role}
                        </p>
                      </div>

                      {/* Partner Option */}
                      {userData.role !== "partner" && (
                        <button
                          type="button"
                          onClick={() => {
                            (setProfileOpen(false),
                              router.push("/partner/onboarding/vehicle"));
                          }}
                          className="group mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-white/80 transition-all duration-200 hover:bg-amber-400/10 hover:text-amber-400"
                        >
                          <Car
                            size={18}
                            className="shrink-0 text-amber-400 transition-transform duration-200 group-hover:scale-110"
                          />

                          <span className="flex-1">Become a Partner</span>

                          <ChevronRight
                            size={16}
                            className="text-white/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-amber-400"
                          />
                        </button>
                      )}

                      {/* Logout */}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.button
                type="button"
                onClick={() => setAuthOpen(true)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center rounded-full bg-amber-500 px-7 py-3 text-sm font-bold text-black shadow-lg shadow-amber-500/15 transition-colors duration-300 hover:bg-amber-400"
              >
                Login
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-xl border border-white/15 bg-white/10 p-2.5 text-white backdrop-blur-md transition-colors hover:bg-white/20 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full w-full px-5 md:hidden"
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
                {/* Navigation Links */}
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? "bg-amber-400/10 text-amber-400"
                            : "text-white/80 hover:bg-white/5 hover:text-amber-400"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile User Actions */}
                <div className="mt-4 border-t border-white/10 pt-4">
                  {userData ? (
                    <div>
                      {/* Mobile Profile */}
                      <button
                        type="button"
                        onClick={() => setProfileOpen((prev) => !prev)}
                        className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-white/5"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-black">
                          {userData.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">
                            {userData.name}
                          </p>
                          <p className="mt-1 text-xs capitalize text-amber-400">
                            {userData.role}
                          </p>
                        </div>

                        <motion.span
                          animate={{ rotate: profileOpen ? 180 : 0 }}
                          className="text-white/60"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>

                      {/* Mobile Profile Options */}
                      <AnimatePresence>
                        {profileOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 border-l border-white/10 pl-4">
                              {userData.role !== "partner" && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setProfileOpen(false);
                                    setMenuOpen(false);
                                    router.push("/partner/onboarding/vehicle");
                                  }}
                                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-amber-400/10 hover:text-amber-400"
                                >
                                  <Car
                                    size={18}
                                    className="shrink-0 text-amber-400"
                                  />
                                  Become a Partner
                                  <ChevronRight
                                    size={15}
                                    className="ml-auto text-white/40"
                                  />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition-colors hover:bg-red-500/10"
                              >
                                <LogOut size={17} />
                                Logout
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setAuthOpen(true);
                      }}
                      className="flex w-full items-center justify-center rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-amber-400"
                    >
                      Login
                    </button>
                  )}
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
