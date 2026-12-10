"use client"

import { apiClient } from "@/lib/apiClient"
import { Star } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

function ProjectContent(){
    const params = useParams()
    const {slug} = params
    const [project,setProject] = useState<any>()
    const [rating, setRating] = useState<any>(0)
    const [active, setActive] = useState<any>()
    const router = useRouter()
    const [clientName, setClientName] = useState("");
    const [clientProfilePic, setClientProfilePic] = useState<any>()
const [clientEmail, setClientEmail] = useState("");
const [clientRole, setClientRole] = useState<any>('')
const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);
const [errorMsg, setErrorMsg] = useState('')

    const fetchProject = async() => {
        try {
            const res = await apiClient.get(`/api/projects/${slug}`)
            setProject(res.data?.project)
        } catch (error) {
            
        }
    }
    
    useEffect(() => {
        fetchProject()
    }, [slug])
    
    console.log(project)

  
    const handleSubmit = async() => {
     
        if(clientName === "" || clientRole === "" || rating === 0 || message === ''){
            setErrorMsg("You might left something empty. Please fill all the fields.")
            return
        }
        setLoading(true)
        try {
            let imageUrl = ''

            if(clientProfilePic){
                const formData = new FormData()
                formData.append('file', clientProfilePic)
                formData.append('upload_preset',process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string)

                const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,{
                method:"POST",
                body:formData,
                
            })

            const cloudData = await cloudRes.json()
            imageUrl = cloudData.secure_url;

            }
            
            const res = await apiClient.post(`/api/testimonials/${project._id}/createTestimonial`,{clientName, clientProfilePic:imageUrl, clientRole, rating,review:message})
            if(res.status === 200 || res.status === 201){
                router.push(`/testimonials/submit/${slug}/thanks`)
            }
        } catch (error) {
            console.log(error)
        }
    }
   
    return(
        <div className="md:min-h-screen w-full bg-gray-300 mx-auto flex flex-col justify-start md:justify-center">
            <div className="min-w-3/6  bg-white min-h-5/6 flex flex-col items-center shadow-lg rounded-2xl   p-8 mx-auto ">
            <div className="flex flex-col  items-center">
                <h2 className="text-blue-900 text-sm font-semibold uppercase">
                    Send feedback for 
                </h2>
                    <h1 className="text-3xl uppercase font-bold">
                        {project?.projectName}
                    </h1>

                    <p className="text-center text-gray-400">Share your honest experience with us. Your feedback helps us improve and showcase our hardwork!</p>
                </div>
                <div className="flex flex-col gap-2 mt-5 items-center">
                    <p className="text-gray-500">How would you rate your experience?</p>
                    <div className="flex items-center gap-2">
{[1,2,3,4,5].map((starRating) => {
    
                        return(
                            <li>
                                <Star width={'36px'} height={'36px'} className={`cursor-pointer transition-colors ${
          starRating <= rating
            ? "fill-amber-400 text-amber-400"
            : "text-gray-400"
        }`} onClick={() => {setRating(starRating)
                                    setActive(!active)
                                }
                                    
                                }/>

                            </li>
                        )
                    })}
                    </div>
                    
                </div>

<div className="w-full flex ">
                <form onSubmit={(e:any) => {
                    e.preventDefault()
                    handleSubmit()
                }} className="w-full flex flex-col gap-4 mt-4 text-left">
  {/* Client Name */}
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">Your Name</label>
    <input
      type="text"
      required
      placeholder="e.g., Ahmad Riaz"
      value={clientName}
      onChange={(e) => setClientName(e.target.value)}
      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
    />
  </div>


  
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">Your Role</label>
    <input
      type="text"
      required
      placeholder="e.g., CEO, HR Manager"
      value={clientRole}
      onChange={(e) => setClientRole(e.target.value)}
      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
    />
  </div>

  {/* Feedback Message */}
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">Your Feedback</label>
    <textarea
      required
      rows={4}
      placeholder="What did you like? How was our service? Describe your experience here..."
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
    />
  </div>

  {/* Submit Button */}
 

  
  <div className="flex flex-col items-center gap-4 mt-1">
    {/* Live Circular Preview */}
    <div className="w-24 h-24 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center overflow-hidden shrink-0">
      {clientProfilePic ? (
        <img
          src={URL.createObjectURL(clientProfilePic)}
          alt="Preview"
          className="w-full h-full  object-cover"
        />
      ) : (
        <span className="text-[11px] text-indigo-400 font-medium">Photo</span>
      )}
    </div>

    {/* File Input (Bina 'value' prop ke!) */}
    <input
      type="file"
      accept="image/*"
      onChange={(e) => {
        if (e.target.files && e.target.files[0]) {
          setClientProfilePic(e.target.files[0]);
        }
      }}
      className="text-xs text-gray-500 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
    />
  </div>
  {errorMsg !== '' && <p className="text-red-500">{errorMsg}</p>}
   <button
    type="submit"
    disabled={loading}
    className="w-full mt-2 bg-indigo-900 hover:bg-indigo-950 text-white font-medium py-3 px-4 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
  >
    {loading ? "Submitting..." : "Submit Testimonial"}
  </button>
  <p className="text-xs text-center text-gray-400 mt-1">
    Your response will be shared with the {slug} team.
  </p>
</form>

</div>
</div>
            
            </div>
       
    )
}

export default function TestimonialForm() {
    return (
        <Suspense fallback={<div className="p-6">Loading page...</div>}>
            <ProjectContent />
        </Suspense>
    );
}