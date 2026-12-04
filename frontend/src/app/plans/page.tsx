"use client";

import React, { useEffect, useState } from "react";
import { Check, Crown, Ticket, Loader2, Sparkles } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { useRouter } from "next/navigation";

const FREE_FEATURES = [
  "1 Active Project",
  "Up to 10 Testimonials",
  "Embeddable Wall of Love",
  "ProofPulse Branding",
];

const PRO_FEATURES = [
  "Unlimited Projects",
  "Unlimited Testimonials",
  "Remove ProofPulse Branding",
  "Priority Support & Lifetime Updates",
];

export default function PlansPage() {

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user,setUser] = useState<any>({})
  const router = useRouter()

  const getUser = async() => {
    try {
        const res = await apiClient.get('/api/auth/me')
        if(res.status === 200 || res.status === 201){
            setUser(res?.data.user)
        }
    } catch (error) {
        console.log(error)
    }
}

useEffect(() => {
    
    getUser()
    
},[])




  async function handleRedeem(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!code.trim()) {
      setError("Please enter a valid redeem code.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.post('/api/redeem-code/redeem',{code: code, userId:user?._id})
      setSuccess(res.data.message)
      if(res.status === 200){
        router.push('/plans/thanks')
      }
      
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
          Simple, Transparent Pricing
        </h1>
        <p className="text-zinc-500 mt-3 max-w-lg mx-auto">
          Start free and upgrade anytime to unlock unlimited projects and white-label embeds.
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">        <div className="rounded-2xl border border-zinc-200 bg-white p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-zinc-900">Free</h2>
              {user?.plan === "free" && (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700">
                  Current Plan
                </span>
              )}
            </div>
            <p className="text-sm text-zinc-500 mt-2">
              Great for testing ProofPulse on your first site.
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-zinc-900">$0</span>
              <span className="text-sm text-zinc-500">/ forever</span>
            </div>

            <ul className="mt-8 space-y-3.5">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-zinc-600">
                  <Check className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            disabled
            className="mt-8 w-full py-2.5 px-4 rounded-xl text-sm font-medium bg-zinc-100 text-zinc-500 cursor-not-allowed"
          >
            {user?.plan === "free" ? "Active Plan" : "Included"}
          </button>
        </div>

 
        <div className="relative rounded-2xl border-2 border-zinc-900 bg-zinc-950 text-white p-8 flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h2 className="text-xl font-semibold">Pro Lifetime</h2>
              </div>
              {user?.plan === "pro" ? (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  Active Plan
                </span>
              ) : (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white text-zinc-900">
                  Best Value
                </span>
              )}
            </div>
            <p className="text-sm text-zinc-400 mt-2">
              Pay once, collect and showcase testimonials forever.
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$39</span>
              <span className="text-sm text-zinc-400">/ one-time</span>
            </div>

            <ul className="mt-8 space-y-3.5">
              {PRO_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-zinc-200">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {user?.plan === "pro" ? (
            <button
              disabled
              className="mt-8 w-full py-2.5 px-4 rounded-xl text-sm font-medium bg-zinc-800 text-amber-400 cursor-default"
            >
              You are on Pro already
            </button>
          ) : (
            <a
              href="#redeem-box"
              className="mt-8 w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-white text-zinc-900 hover:bg-zinc-200 transition text-center block"
            >
              Upgrade with Code
            </a>
          )}
        </div>
      </div>

  
      <div
        id="redeem-box"
        className="mt-12 max-w-4xl mx-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white border border-zinc-200 shadow-sm shrink-0">
              <Ticket className="w-5 h-5 text-zinc-800" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-900">
                Have an AppSumo or Redeem Code?
              </h3>
              <p className="text-sm text-zinc-500 mt-0.5">
                Enter your code below to instantly unlock the Pro Lifetime plan.
              </p>
            </div>
          </div>

          {user.plan === "pro" ? (
            <div className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-xl">
              Pro plan is already active on your account.
            </div>
          ) : (
            <form onSubmit={handleRedeem} className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="PP-XXXXXXXX"
                disabled={loading}
                className="px-4 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm font-mono uppercase tracking-wider text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 md:w-52"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-xl text-sm font-medium bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50 transition flex items-center justify-center gap-2 shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Applying...
                  </>
                ) : (
                  "Apply Code"
                )}
              </button>
            </form>
          )}
        </div>

        {/* Feedback Messages */}
        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 px-4 py-2.5 rounded-xl">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-xl">
            {success}
          </p>
        )}
      </div>
    </div>
  );
}