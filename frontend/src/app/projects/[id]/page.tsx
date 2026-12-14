'use client'

import Testimonial from "@/components/Testimonial";
import { apiClient } from "@/lib/apiClient";
import { Check, Code2, Copy, Globe, Link2, Share, Trash, Upload, View } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function ProjectContent() {
    const params = useParams()
    const { id } = params
    const [project, setProject] = useState<any>()
    const [testimonials, setTestimonials] = useState<any>()
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [copiedCollectionLink, setCopiedCollectionLink] = useState(false)
    const [copiedWallOfLove, setCopiedWallOfLove] = useState(false)
    const [openLink, setOpenLink] = useState(false)
    const [copiedType,setCopiedType] = useState<"Html" | "react" | "link" | null>(null)


    const [origin, setOrigin] = useState<any>('')

    useEffect(() => {
  setOrigin(window.location.origin);
}, []);
    


     function copyEmbed(text: any) {
        navigator.clipboard.writeText(text)
    }

    const handleCopyOption = (type: "Html" | "react" | "link" ,value: string) => {
        copyEmbed(value)
        setCopiedType(type)
        setTimeout(() => {
            setCopiedType((prev) => prev === type ? null : prev)
        },2000)
    }




    const fetchData = async () => {
        try {
            const res = await apiClient.get(`/api/projects/getProjectById/${id}`)
            setProject(res.data.project)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchTestimonials = async () => {
        try {
            const res = await apiClient.get(`/api/testimonials/getTestimonial/${id}`)
            setTestimonials(res.data?.testimonials)
        } catch (error) {

        }
    }

    useEffect(() => {
        if (id) {
            fetchData()
            fetchTestimonials()
        }
    }, [id])

    console.log(testimonials)


    const testimonialsCount = testimonials?.length



    function copyCollectionLink(value: any) {
        navigator.clipboard.writeText(value)
        setCopiedCollectionLink(true)
    }

    const deleteTestimonial = async (id: any) => {
        const previousTestimonials = [...testimonials]

        setTestimonials((prev: any) =>
            prev.filter((item: any) =>
                item._id !== id
            ))
        try {
            const delRes = await apiClient.delete(`/api/testimonials/deleteTestimonial/${id}`)


        } catch (error) {

        }
    }
    const approveTestimonial = async (id: any) => {
        const previousTestimonials = [...testimonials]

        setTestimonials((prev: any) =>
            prev.map((item: any) =>
                item._id === id ? { ...item, isApproved: !item.isApproved } : item
            )
        )
        try {
            const approveRes = await apiClient.patch(`/api/testimonials/approveTestimonial/${id}`)

        } catch (error) {

            setTestimonials(previousTestimonials)
        }
    }

    const deleteProject = async(id:any) => {
        try {
            const res = await apiClient.delete(`/api/projects/deleteProject/${id}`)
            console.log(res)
            if(res.status === 201 || res.status === 200){
                router.push('/projects')
            }
        } catch (error) {
            
        }
    }
   

    // const origin = typeof window !== undefined ? window.location.origin : ''

    const collectionLink: any = `${origin}/testimonials/submit/${project?.slug}`;

    const embedCodeForReact = `<iframe src="${origin}/embed/${project?.slug}" width="100%" height="600px" style={{border:"none", borderRadius:"16px"}} loading="lazy" title="Customer Testimonials" ></iframe>
     `
    const embedCodeForHtml = `<iframe src="${origin}/embed/${project?.slug}" width="100%" height="600px" style="border :none; border-radius:16px; min-height:600px;" loading="lazy" title="Customer Testimonials" ></iframe>
     `

     const embedLink = `${origin}/embed/${project?.slug}`


    return (
  <div className="min-h-screen w-full bg-slate-50/70 px-4 py-6 sm:px-6 sm:py-8">
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="min-w-0">
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900 capitalize truncate">
            {project?.projectName}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage your reviews and share your review collection link
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Delete project"
          className="shrink-0 bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white p-2.5 rounded-xl transition-colors cursor-pointer"
        >
          <Trash className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-center">
          <p className="text-sm font-medium text-gray-500">Total Reviews</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
            {testimonialsCount > 0 ? testimonialsCount : "No"}{" "}
            {testimonialsCount === 1 ? "Review" : "Reviews"}
          </h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-center gap-2">
          <p className="text-sm font-medium text-gray-500">
            Testimonial Collection Link
          </p>
          <div className="flex items-center gap-2 w-full">
            <input
              type="text"
              readOnly
              value={collectionLink}
              className="w-full min-w-0 px-3.5 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
            />
            <button
              type="button"
              onClick={() => copyCollectionLink(collectionLink)}
              title="Copy link"
              className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-colors cursor-pointer"
            >
              {copiedCollectionLink ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Testimonials
          </h2>

          <div className="flex items-center gap-2.5">
           <div className="relative inline-block">
  
  <button
    type="button"
    onClick={() => setOpenLink(!openLink)}
    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors cursor-pointer shadow-xs"
  >
    <Upload className="w-4 h-4" />
    <span>Export</span>
  </button>

 
  {openLink && (
    <div className="absolute left-0 md:right-0 mt-2 w-72 sm:w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
      <div className="px-2.5 py-1.5 border-b border-slate-100 mb-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Share &amp; Embed Options
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => handleCopyOption("react", embedCodeForReact)}
          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Code2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900">React / Next.js</p>
              <p className="text-[11px] text-slate-500 truncate">Copy JSX component snippet</p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-medium text-indigo-600">
            {copiedType === "react" ? (
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <Check className="w-3.5 h-3.5" /> Copied
              </span>
            ) : (
              "Copy"
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleCopyOption("Html", embedCodeForHtml)}
          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 shrink-0 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Globe className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900">HTML Embed</p>
              <p className="text-[11px] text-slate-500 truncate">WordPress, Wix &amp; other sites</p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-medium text-indigo-600">
            {copiedType === "Html" ? (
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <Check className="w-3.5 h-3.5" /> Copied
              </span>
            ) : (
              "Copy"
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleCopyOption("link", embedLink)}
          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 transition-colors cursor-pointer group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 shrink-0 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Link2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900">Public Link</p>
              <p className="text-[11px] text-slate-500 truncate">{embedLink}</p>
            </div>
          </div>
          <span className="shrink-0 text-xs font-medium text-indigo-600">
            {copiedType === "link" ? (
              <span className="inline-flex items-center gap-1 text-emerald-600">
                <Check className="w-3.5 h-3.5" /> Copied
              </span>
            ) : (
              "Copy"
            )}
          </span>
        </button>
      </div>
    </div>
  )}
</div>
            {/* <button
              type="button"
              onClick={() => copyEmbed(embedCodeForReact)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              {copiedWallOfLove ? (
                <>
                  <Check className="w-4 h-4" /> Copied
                </>
              ) : (
                <>
                  <Share className="w-4 h-4" /> Export
                </>
              )}
            </button> */}

            <Link
              href={project?.slug ? `/embed/${project.slug}` : "#"}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
            >
              <View className="w-4 h-4" /> Preview
            </Link>
          </div>
        </div>

        {testimonials && testimonials.length > 0 ? (
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5 list-none">
            {testimonials.map((testi: any, i: number) => (
              <li key={testi._id || i}>
                <Testimonial
                  clientName={testi.clientName}
                  clientRole={testi.clientRole}
                  rating={testi.rating}
                  review={testi.review}
                  clientImage={testi.clientProfilePic}
                  isActive={testi.isApproved}
                  delFn={() => deleteTestimonial(testi._id)}
                  approveFn={() => approveTestimonial(testi?._id)}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-12 text-gray-400 text-sm">
            No testimonials yet. Share your collection link to get started!
          </div>
        )}
      </div>
    </div>

   
    {open && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
        <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Delete Project
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-800">
                {project?.projectName}
              </span>
              ? This action cannot be undone.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => deleteProject(id)}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}


export default function Project() {
    return (
        <Suspense fallback={<div className="p-6">Loading page...</div>}>
            <ProjectContent />
        </Suspense>
    );
}