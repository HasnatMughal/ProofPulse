"use client";

import React from "react";
import Link from "next/link";
import { Check, Crown } from "lucide-react";

interface PricingSectionProps {
  isCurrentPlanFree?: boolean;
  onUpgradeClick?: () => void;
}

export default function PricingSection({
  isCurrentPlanFree = false,
  onUpgradeClick,
}: PricingSectionProps) {
  const freeFeatures = [
    "1 Active Project",
    "Up to 10 Testimonials",
    "Shareable Wall of Love",
    "ProofPulse Branding",
  ];

  const proFeatures = [
    "Unlimited Projects",
    "Unlimited Testimonials",
    "Remove ProofPulse Branding",
    "Priority Support & Lifetime Updates",
  ];

  return (
    <section id="pricing" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            Start free and upgrade anytime to unlock unlimited projects and white-label
            Wall of Love pages.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-slate-900">Free</h3>
                {isCurrentPlanFree && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Current Plan
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-sm text-slate-500">
                Great for testing ProofPulse on your first site.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                  $0
                </span>
                <span className="text-sm text-slate-500">/ forever</span>
              </div>

              <ul className="mt-7 space-y-3.5">
                {freeFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                    <Check className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              {isCurrentPlanFree ? (
                <button
                  type="button"
                  disabled
                  className="w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-500 cursor-default"
                >
                  Active Plan
                </button>
              ) : (
                <Link
                  href="/signup"
                  className="block w-full text-center rounded-xl bg-slate-100 hover:bg-slate-200/80 py-3 text-sm font-semibold text-slate-900 transition"
                >
                  Start Free
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-[#050505] text-white p-7 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-400" />
                  <h3 className="text-xl font-bold text-white">Pro Lifetime</h3>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-950">
                  Best Value
                </span>
              </div>

              <p className="mt-1.5 text-sm text-slate-400">
                Pay once, collect and showcase testimonials forever.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  $39
                </span>
                <span className="text-sm text-slate-400">/ one-time</span>
              </div>

              <ul className="mt-7 space-y-3.5">
                {proFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-slate-200">
                    <Check className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              {onUpgradeClick ? (
                <button
                  type="button"
                  onClick={onUpgradeClick}
                  className="w-full rounded-xl bg-white hover:bg-slate-100 py-3 text-sm font-bold text-slate-950 transition cursor-pointer"
                >
                  Upgrade with Code
                </button>
              ) : (
                <Link
                  href="/signup?plan=pro"
                  className="block w-full text-center rounded-xl bg-white hover:bg-slate-100 py-3 text-sm font-bold text-slate-950 transition"
                >
                  Upgrade with Code
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}