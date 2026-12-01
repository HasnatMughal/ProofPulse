"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare, Copy, Check, ArrowRight } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

interface ProjectCardProps {
  id: any;
  slug:any;
  name: string;
  description?: string;
  reviewCount?: number;
}

export default function ProjectCard({
  id,
  name,
  description,
  slug,
  reviewCount = 0,
}: ProjectCardProps) {
  const [copied, setCopied] = useState(false);
  const [testimonials,setTestimonials] = useState<any[]>([])

  const handleCopyLink = () => {
    const link = `${window.location.origin}/testimonials/submit/${slug}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  console.log(id)
  const fetchTestimonials = async () => {
          try {
              const res = await apiClient.get(`/api/testimonials/getTestimonial/${id}`)
              setTestimonials(res.data?.testimonials)
          } catch (error) {
  
          }
      }

      useEffect(() => {
        fetchTestimonials()
      },[id])

      const testimonialCount = testimonials?.length >= 0 && testimonials?.length || 0
  

  return (
    <div className="flex flex-col justify-between w-full p-6 bg-white border border-gray-200/80 rounded-2xl shadow-xs hover:shadow-md hover:border-indigo-300 transition-all group">
      
     
      <div>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
            {name}
          </h3>
          <span className="px-2.5 py-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full shrink-0">
            Active
          </span>
        </div>

        {/* Optional Description */}
        <p className="text-xs text-gray-500 line-clamp-2 min-h-[32px]">
          {description || "Share your collection link with clients to start gathering testimonials."}
        </p>
      </div>

      {/* 2. MIDDLE: Review Count */}
      <div className="my-5">
        <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
          Review Count
        </p>
        <div className="flex items-center gap-2 mt-1 text-sm font-semibold text-gray-800">
          <MessageSquare className="w-4 h-4 text-indigo-500" />
          <span>{testimonialCount === 0 || testimonialCount === 1 ? `${testimonialCount} review` : `${testimonialCount} reviews`}</span>
        </div>
      </div>

      {/* 3. BOTTOM: Copy Link & Manage Button */}
      <div className="flex items-center justify-between w-full pt-4 border-t border-gray-100 gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200/80 rounded-xl transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-gray-500" />
              <span>Copy collection link</span>
            </>
          )}
        </button>

        <Link
          href={`/projects/${id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-2 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl transition-all"
        >
          <span>Manage</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}