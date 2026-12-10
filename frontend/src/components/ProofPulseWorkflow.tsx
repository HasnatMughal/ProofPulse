"use client";

import React, { useState } from "react";
import { Star, Check, Copy, Trash2, Eye, Upload } from "lucide-react";

export default function ProofPulseWorkflow() {
  const [copied, setCopied] = useState(false);
  const [isApproved, setIsApproved] = useState(true);

  const shareLink = "https://proof-pulse-one.vercel.app/testimonials/submit/acme-launch";

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="workflow" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            How ProofPulse Works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Collect, approve, and showcase in 3 simple steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500">
            No complex setup. Share your link, toggle what goes live, and share your Wall of Love.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-black">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-xs">
                  1
                </span>
                Share Collection Link
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Send one link to clients
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Every project gets a dedicated submission page — clients submit feedback in seconds.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 p-4 bg-slate-50/40">
              <p className="text-xs font-semibold text-slate-700 mb-2.5">
                Testimonial Collection Link
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
                  {shareLink}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy link"
                  className="shrink-0 h-9 w-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center transition cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                {copied ? "Link copied to clipboard!" : "Click the button to test copying"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-black">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-xs">
                  2
                </span>
                Approve &amp; Manage
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Control what goes public
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Review submissions in your dashboard, toggle visibility, or export anytime.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 p-4 bg-white">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-slate-900">Testimonials</span>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Upload className="w-3 h-3" /> Export
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Eye className="w-3 h-3" /> Preview
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 shrink-0 rounded-full bg-[#1E293B] flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-amber-300" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Ayesha Khan</p>
                      <p className="text-[11px] text-slate-500">Product Manager, Northwind</p>
                    </div>
                  </div>

                  
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isApproved}
                      onClick={() => setIsApproved(!isApproved)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 transition-colors ${
                        isApproved
                          ? "border-emerald-500 bg-white"
                          : "border-slate-300 bg-slate-100"
                      }`}
                    >
                      <span
                        className={`my-auto inline-block h-3 w-3 transform rounded-full transition ${
                          isApproved
                            ? "translate-x-4 bg-emerald-500"
                            : "translate-x-0.5 bg-slate-400"
                        }`}
                      />
                    </button>
                    <Trash2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

               
                <div className="flex items-center gap-0.5 mt-2.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= 4
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  The onboarding was smooth and the team replied within an hour every single time.
                </p>
              </div>
            </div>
          </div>

          
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-black">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-xs">
                  3
                </span>
                Wall of Love
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                Showcase verified proof
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Approved reviews appear on your clean Wall of Love page ready to share.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/40 p-4 flex flex-col justify-between">
              {isApproved ? (
                <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                    <div className="relative h-9 w-9 shrink-0 rounded-full bg-[#1E293B] flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-amber-300" />
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-white">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Ayesha Khan</p>
                      <p className="text-[11px] text-slate-500">Product Manager, Northwind</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 mt-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= 4
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    “The onboarding was smooth and the team replied within an hour every single time.”
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center">
                  <p className="text-xs text-slate-400">
                    Hidden from Wall of Love. Turn the toggle ON in Step 2 to show it again.
                  </p>
                </div>
              )}

              <div className="mt-3 flex justify-end">
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] text-slate-500 shadow-2xs">
                  Powered by <strong className="font-bold text-indigo-600">ProofPulse</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}