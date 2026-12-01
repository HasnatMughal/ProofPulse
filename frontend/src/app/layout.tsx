import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // Jitne weights chahiye
  variable: "--font-poppins"
})

export const metadata = {
  title: "ProofPulse - Testimonial SaaS",
  description: "Collect and manage customer testimonials effortlessly",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-screen h-full flex flex-col">
        <div className="flex md:flex-row flex-col ">
          <Suspense fallback="null">
          <Navbar />

          </Suspense>
        {children}

        </div>
        
        </body>
    </html>
  );
}
