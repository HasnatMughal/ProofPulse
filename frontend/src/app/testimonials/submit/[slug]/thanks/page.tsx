"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Sparkles, RotateCcw } from "lucide-react";

function ThankYouContent() {
  const params = useParams();
  const slug = params?.slug as string;

  return (
    <div className="min-h-screen w-full bg-[#f9f9f8] flex flex-col items-center justify-center p-4 relative">
      

      
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
      
        <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-5">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        
        <p className="text-[11px] font-bold tracking-widest text-indigo-600 uppercase mb-1">
          Feedback Received
        </p>

       
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Thank you so much!
        </h1>

       
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Your testimonial for{" "}
          <span className="font-semibold text-gray-800 capitalize">
            {slug ? slug.replace(/-/g, " ") : "our team"}
          </span>{" "}
          has been submitted successfully. We truly appreciate your time and support!
        </p>

       
        <Link
          href={`/testimonials/submit/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-indigo-600 transition-colors py-2 px-4 rounded-lg hover:bg-gray-50"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Submit another response
        </Link>

        
        <div className="w-full border-t border-gray-100 my-6"></div>

        <div className="bg-indigo-50/60 border border-indigo-100/80 rounded-xl p-4 w-full flex flex-col items-center">
          <p className="text-xs text-gray-600 mb-2.5">
            Want to collect testimonials like this for your own business?
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-indigo-900 hover:bg-indigo-950 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Collect free with ProofPulse
          </Link>
        </div>
        
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm text-gray-400">Loading...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}