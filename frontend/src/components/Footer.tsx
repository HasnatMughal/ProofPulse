"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import LogoDark from "./LogoDark";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200/90 py-4 px-2 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <Link href="/" className="inline-flex items-center gap-2">
           <LogoDark />
          </Link>
          <span className="hidden sm:inline text-slate-300">•</span>
          <p className="text-xs text-slate-500">
            Collect, approve, and showcase client testimonials.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600">
          <Link href="#workflow" className="hover:text-slate-950 transition">
            How it works
          </Link>
          <Link href="#pricing" className="hover:text-slate-950 transition">
            Pricing
          </Link>
          <Link href="/login" className="hover:text-slate-950 transition">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-black  font-semibold transition"
          >
            Start Free →
          </Link>
        </nav>

        <p className="text-xs text-slate-400">
          © 2026 ProofPulse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}