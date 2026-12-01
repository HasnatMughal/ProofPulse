"use client";

import React, { useEffect, useState } from "react";
import { apiClient } from "@/lib/apiClient";

type ProjectItemProps = {
  id: any;
  title: string;
  status: string;
  createdAt: string;
};

function ProjectListItem({ id, title, status, createdAt }: ProjectItemProps) {
  const [review, setReview] = useState(0);

  useEffect(() => {
    if (!id) return;

    const fetchProjectTestimonials = async () => {
      try {
        const res = await apiClient.get(`/api/testimonials/getTestimonial/${id}`);
        setReview(res?.data?.testimonials?.length ?? 0);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProjectTestimonials();
  }, [id]);

  const isActive = (status || "active").toLowerCase() === "active";

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <div className="group flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 w-full bg-white border border-gray-100 hover:border-indigo-200 hover:bg-slate-50/60 rounded-xl px-5 py-4 shadow-2xs transition-all cursor-pointer">
      {/* Left: Avatar + Title + Formatted Date */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
          {title?.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition truncate">
            {title}
          </h3>
          {formattedDate && (
            <p className="text-xs text-gray-400">Created {formattedDate}</p>
          )}
        </div>
      </div>

      {/* Right (Desktop) / Bottom Bar (Mobile): Reviews + Status */}
      <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t border-gray-100 md:border-t-0">
        <div className="flex items-baseline gap-1.5 md:block md:text-right">
          <p className="text-sm font-bold text-gray-900">{review}</p>
          <p className="text-xs md:text-[11px] text-gray-400">
            {review === 1 ? "Review" : "Reviews"}
          </p>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border shrink-0 ${
            isActive
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-gray-100 text-gray-600 border-gray-200"
          }`}
        >
          {status || "Active"}
        </span>
      </div>
    </div>
  );
}

export default ProjectListItem;