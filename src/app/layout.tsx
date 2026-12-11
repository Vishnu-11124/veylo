import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/SessionProvider";
import ReduxProvider from "@/redux/ReduxProvider";
import InitUser from "@/InitUser";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veylo - Vehicle Booking System | Book Your Ride",
  description:
    "Explore available vehicles and book your preferred ride with ease. A convenient vehicle booking platform built with Next.js and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <ReduxProvider>
            <InitUser />
            {children}
          </ReduxProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
