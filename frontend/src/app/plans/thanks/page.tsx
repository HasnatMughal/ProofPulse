"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Crown, ArrowRight, Sparkles } from "lucide-react";

const UNLOCKED_PERKS = [
  "Unlimited Projects",
  "Unlimited Testimonials",
  "Remove ProofPulse Branding",
  "Lifetime Pro Access",
];

export default function RedeemSuccessPage() {
  return (
    <div className="min-h-[80vh] flex w-full items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
        
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-6">
          <Crown className="w-7 h-7 text-amber-500" />
        </div>

     
        

    
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Welcome to ProofPulse Pro!
        </h1>
        <p className="text-sm text-zinc-500 mt-2">
          Thank you for upgrading. Your Lifetime Pro plan is now active and ready to use.
        </p>

        <div className="mt-6 rounded-xl bg-zinc-50 border border-zinc-200 p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
            What&apos;s Unlocked
          </p>
          <ul className="space-y-2.5">
            {UNLOCKED_PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2.5 text-sm text-zinc-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

   
        <Link
          href="/dashboard"
          className="mt-7 w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition inline-flex items-center justify-center gap-2"
        >
          Go to Dashboard
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}