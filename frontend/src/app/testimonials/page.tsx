'use client'

import SingleTestimonial from "@/components/SingleTestimonial"
import TestimonialGrid from "@/components/TestimonialGrid"
import { apiClient } from "@/lib/apiClient"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

function ProjectContent(){
    const {slug} = useParams()
    const [testimonials, setTestimonials] = useState<any>([])
    const [loading, setLoading] = useState(false)
    const [projectId, setProjectId] = useState('')

    const getTestimonials = async() => {
        setLoading(true)
        try {
            const res = await apiClient.get(`/api/testimonials/getAllTestimonials`)
            console.log(res.data)
            setTestimonials(res.data.testimonials)
            setProjectId(res.data.testimonials)
            if(res.status === 200 || res.status === 201){
                setLoading(false)
            }

        } catch (error) {
            
        }
    }

    

    useEffect(() => {
        getTestimonials()
    },[slug])

    

    return(
        <div className="min-h-screen w-full bg-slate-50/50 py-10 px-4 sm:px-6 lg:px-8 relative">
  <div className="max-w-6xl mx-auto">
    
    {/* Optional Header (Agar rakhna chaho) */}
    <div className="text-center mb-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
        Recent Testimonials
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        View all the recent testimonials from your clients
      </p>
    </div>

    {/* 1. Loading State */}
    {loading ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-44 rounded-2xl bg-gray-200/70 animate-pulse p-5"
          />
        ))}
      </div>
    ) : testimonials && testimonials.length > 0 ? (
      /* 2. Responsive Grid with Proper Gap & Key */
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {testimonials.map((testi: any) => (
          <div key={testi._id} className="w-full">
            <SingleTestimonial
              clientName={testi.clientName}
              clientImage={testi.clientProfilePic}
              clientRole={testi.clientRole}
              review={testi.review}
              rating={testi.rating}
              projectId={testi.projectId}
            />
          </div>
        ))}
      </div>
    ) : (
      /* 3. Empty State (Agar koi approved review na ho) */
      <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
        <p className="text-gray-500 text-sm">
          No approved reviews yet.
        </p>
      </div>
    )}

    {/* SaaS Branding Badge */}
    <div className="mt-10  absolute bottom-0 right-2">
      <span className="inline-flex items-end  gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white text-gray-500 border border-gray-200 shadow-xs">
        Powered by <strong className="text-indigo-600">ProofPulse</strong>
      </span>
    </div>

  </div>
</div>
    )
}

export default function Testimonials() {
    return (
        <Suspense fallback={<div className="p-6">Loading page...</div>}>
            <ProjectContent />
        </Suspense>
    );
}