"use client";

import React, { useState } from "react";
import { Star, Check, Copy, Sparkles } from "lucide-react";

export default function WorkflowSection() {
  const [rating, setRating] = useState<number>(5);
  const [isApproved, setIsApproved] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const embedCode = `<script src="https://proof-pulse-one.vercel.app/embed.js" data-id="proj_68a2"></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="workflow" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-zinc-200/80">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-zinc-500">
            How it works — 3 steps
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
            From client feedback to your website in 2 minutes.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#F7F6F2] border border-zinc-200/90 p-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-emerald-600">01 / Collect Feedback</span>
              <h3 className="mt-1 text-base font-semibold text-zinc-900">
                Share one clean link
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Clients leave a rating and review in seconds — no login needed.
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-white border border-zinc-200/80 p-4 shadow-xs space-y-3">
              <div>
                <p className="text-xs font-semibold text-zinc-800 mb-1.5">Give your feedback</p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-110"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-zinc-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                readOnly
                value="David Kim"
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 text-xs text-zinc-700 outline-none"
              />
              <input
                type="text"
                readOnly
                value="Founder, Voxel"
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 text-xs text-zinc-700 outline-none"
              />
              <textarea
                readOnly
                rows={2}
                value="ProofPulse made collecting client reviews seamless. Setup took 45 seconds."
                className="w-full rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 text-xs text-zinc-700 resize-none outline-none"
              />

              <button
                type="button"
                className="w-full rounded-lg bg-emerald-600 py-2 text-xs font-medium text-white hover:bg-emerald-700 transition"
              >
                Submit Testimonial →
              </button>
            </div>
          </div>

         
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            
              <div className="rounded-2xl bg-[#F7F6F2] border border-zinc-200/90 p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-emerald-600">02 / Approve Reviews</span>
                  <h3 className="mt-1 text-base font-semibold text-zinc-900">
                    Curate what goes live
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    Toggle approval with one click from your dashboard.
                  </p>
                </div>

                <div className="mt-5 rounded-xl bg-white border border-zinc-200/80 p-4 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-800">
                      Incoming Review
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                        isApproved
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {isApproved ? "Approved" : "Pending"}
                    </span>
                  </div>

                  <div className="rounded-lg bg-zinc-50 border border-zinc-200/70 p-3">
                    <p className="text-xs font-semibold text-zinc-900">
                      David Kim · <span className="font-normal text-zinc-500">Founder, Voxel</span>
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-600 leading-relaxed">
                      “ProofPulse made collecting client reviews seamless. Setup took 45 seconds.”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-zinc-100">
                    <span className="text-xs font-medium text-zinc-700">
                      Show on Wall of Love
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isApproved}
                      onClick={() => setIsApproved(!isApproved)}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                        isApproved ? "bg-emerald-600" : "bg-zinc-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 ${
                          isApproved ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

             <div className="rounded-2xl bg-[#F7F6F2] border border-zinc-200/90 p-5 flex flex-col justify-between">
  <div>
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-emerald-600">03 / Share & Display</span>
      <span className="text-[11px] text-zinc-500 bg-white border border-zinc-200 px-2 py-0.5 rounded-full">
        Live preview
      </span>
    </div>
    <h3 className="mt-1 text-base font-semibold text-zinc-900">
      Publish approved reviews
    </h3>
    <p className="mt-1 text-xs text-zinc-500">
      Approved testimonials update automatically in your widget view.
    </p>
  </div>

  <div className="mt-5 rounded-xl bg-white border border-zinc-200/80 p-4 shadow-xs flex flex-col justify-between min-h-[175px]">
    {isApproved ? (
      <div>
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-zinc-900 text-white flex items-center justify-center text-xs font-semibold">
            DK
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-900">David Kim</p>
            <p className="text-[11px] text-zinc-500">Founder, Voxel</p>
          </div>
        </div>

        <div className="flex items-center gap-0.5 mt-2.5">
          {Array.from({ length: rating }).map((_, idx) => (
            <Star
              key={idx}
              className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
            />
          ))}
        </div>

        <p className="mt-2 text-xs text-zinc-700 leading-relaxed">
          “ProofPulse made collecting client reviews seamless. Setup took 45 seconds.”
        </p>
      </div>
    ) : (
      <div className="my-auto text-center py-6">
        <p className="text-xs text-zinc-400">
          Toggle “Show on Wall of Love” in Step 2 to publish this review.
        </p>
      </div>
    )}

    <div className="mt-4 pt-2.5 border-t border-zinc-100 flex justify-center">
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 bg-zinc-50 border border-zinc-200/80 px-2.5 py-0.5 rounded-full">
        <Sparkles className="w-3 h-3 text-emerald-600" />
        Powered by ProofPulse
      </span>
    </div>
  </div>
</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}