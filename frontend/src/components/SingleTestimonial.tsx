import React, { useEffect, useState } from 'react'
import { Star, CheckCircle2 } from "lucide-react";
import { apiClient } from '@/lib/apiClient';
import Link from 'next/link';


type TestimonialProps = {
  clientImage?: string;
  clientName: string;
  clientRole?: string;
  rating: number;
  review: string;
  projectId:any;
};

function SingleTestimonial({
   clientImage,
     clientName,
     rating,
     clientRole,
     review,
     projectId
   }: TestimonialProps) {
     // Safe check: image tabhi dikhao jab waqai valid string ho
     const hasValidImage = clientImage && clientImage.trim() !== "";
     const [projectName, setProjectName] = useState('')
     
   
     const fetchproject = async() => {
       try {
       const res = await apiClient.get(`/api/projects/getProjectById/${projectId}`)
        setProjectName(res.data?.project?.projectName)
       } catch (error) {
        
       }
     }

     useEffect(() => {
        fetchproject()
     },[projectId])
   
     return (
       <div className="group flex flex-col justify-between bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 hover:-translate-y-0.5 transition-all duration-200 rounded-2xl p-5 gap-3.5">
         <div className="flex flex-col gap-3">
           {/* Top Row: Avatar + Name/Role */}
             <p className="text-lg  text-gray-500 truncate w-full">
                Project: <Link className='text-blue-600 hover:text-blue-700' href={`/projects/${projectId}`}>{projectName}</Link>
               </p>
           <div className="flex items-center gap-3 pb-3 border-b border-gray-100 w-full">
             <div className="relative rounded-full w-11 h-11 shrink-0">
               {hasValidImage ? (
                 <img
                   src={clientImage}
                   alt={clientName}
                   className="w-full h-full object-cover rounded-full border border-gray-100"
                 />
               ) : (
                 <div className="bg-indigo-50 text-indigo-600 font-semibold text-xs uppercase w-full h-full rounded-full flex items-center justify-center border border-indigo-100">
                   {clientName?.slice(0, 2) || "CL"}
                 </div>
               )}
               {/* Chota Verified Tick (Pro SaaS Feel ke liye) */}
               <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-white absolute -bottom-0.5 -right-0.5" />
             </div>
   
             <div className="flex flex-col items-start min-w-0">
               <p className="text-sm font-semibold text-gray-900 truncate w-full">
                 {clientName}
               </p>
               <p className="text-xs text-gray-500 truncate w-full">
                 {clientRole || "Verified Client"}
               </p>
               
             </div>
           </div>
   
           {/* Middle Row: Compact Stars */}
           <div className="flex items-center gap-0.5">
             {[1, 2, 3, 4, 5].map((starRating) => (
               <Star
                 key={starRating}
                 className={`w-4 h-4 ${
                   starRating <= rating
                     ? "text-amber-400 fill-amber-400"
                     : "text-gray-200 fill-gray-200"
                 }`}
               />
             ))}
           </div>
   
           {/* Bottom Row: Review Text */}
           <p className="text-sm text-gray-600 leading-relaxed break-words">
             "{review}"
           </p>
         </div>
       </div>
     );
   }
   
   export default SingleTestimonial;