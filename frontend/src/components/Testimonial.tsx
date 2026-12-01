import { Star, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import React from "react";

type TestimonialProps = {
  clientImage?: string;
  clientName: string;
  clientRole?: string;
  rating: number;
  review: string;
  isActive: boolean;
  approveFn: () => void;
  delFn: () => void;
};

function Testimonial({
  clientImage,
  clientName,
  rating,
  clientRole,
  review,
  isActive,
  approveFn,
  delFn,
}: TestimonialProps) {
  return (
    <div className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-4 sm:p-5 shadow-2xs transition-all flex flex-col gap-3">
      {/* Top Row: Client Info + Actions */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden border border-gray-100">
            {clientImage ? (
              <img
                src={clientImage}
                alt={clientName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="bg-indigo-50 text-indigo-600 w-full h-full flex items-center justify-center text-sm font-semibold uppercase">
                {clientName?.slice(0, 2)}
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {clientName}
            </p>
            {clientRole && (
              <p className="text-xs text-gray-500 truncate">{clientRole}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={approveFn}
            title={isActive ? "Unapprove" : "Approve"}
            className="cursor-pointer transition-transform active:scale-95"
          >
            {isActive ? (
              <ToggleRight className="w-7 h-7 text-emerald-500" />
            ) : (
              <ToggleLeft className="w-7 h-7 text-gray-400 hover:text-gray-600" />
            )}
          </button>

          <button
            type="button"
            onClick={delFn}
            title="Delete testimonial"
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

     
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((starRating) => (
          <Star
            key={starRating}
            className={`w-4 h-4 ${
              starRating <= rating
                ? "text-amber-400 fill-amber-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-sm text-gray-700 leading-relaxed ">
        {review}
      </p>
    </div>
  );
}

export default Testimonial;