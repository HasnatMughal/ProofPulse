'use client'

import { apiClient } from "@/lib/apiClient"
import getUser from "@/lib/getUser"
import { Eye, EyeClosed } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Settings(){
    const [name, setName] = useState('')
    const [userAvatar, setUserAvatar] = useState<File | null | string>('')
    const [password, setPassword] = useState('')
    const [currentPass, setCurrentPass] = useState('')
    const router = useRouter()
    const [successMsg, setSuccessMsg] = useState('')
    const [error, setError] = useState('')
    const [user, setUser] = useState<any>()
    const [userProjects, setUserProjects] = useState<any>()
    const [userTestimonials, setUserTestimonials] = useState<any>()
    const [saving, setSaving] = useState(false)
    const [showPass, setShowPass] = useState(false)
    const [showCurrPass, setShowCurrPass] = useState(false)

    const MAX_FILE_SIZE = 2 * 1024 * 1024

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target?.files?.[0]

        if(!file) return;

        if(file.size > MAX_FILE_SIZE){
            alert("Image size must be less than 2 MB")
            e.target.value = ''
            return
        }

        if(!file.type.startsWith("image/")){
            alert("Please select a valid image file");
            e.target.value = '';
            return

        }

        setUserAvatar(file)
    }

    const [open, setOpen] = useState(false)

    useEffect(() => {
       ( async function getUserData(){
           const userData = await getUser()
           setUser(userData)
        } )();
        (async function getUserProjects() {
            try {
                const res = await apiClient.get('/api/projects/getUserProjects')
                setUserProjects(res.data?.projects)
            } catch (error) {
                console.log(error)
            }
        }) ();
        (async function getUserTestimonials() {
            try {
                const res = await apiClient.get('/api/testimonials/getAllTestimonials')
                setUserTestimonials(res.data?.testimonials)
            } catch (error) {
                console.log(error)
            }
        }) ()
    }, [])
    
    console.log(userTestimonials)
 
    const logout = async() => {
        try {
            const res = await apiClient.post('/api/auth/logout')
            if(res.status === 200){
                router.push('/login')
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleSubmit = async() => {
        setSaving(true)
        try {
            let imageUrl = ''

        if(userAvatar){
            const formData = new FormData()
            formData.append('file', userAvatar)
            formData.append('upload_preset',process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string)

             const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,{
                method:"POST",
                body:formData,
            })

                const cloudData = await cloudRes.json()
            imageUrl = cloudData.secure_url;
        }
       
            const res = await apiClient.patch(`/api/auth/updateData`,{
                userName:name,
                avatar:imageUrl,
               
            })
          
            if(res.status === 200 || res.status === 201){
                router.refresh()
                setUser(res.data.userUpdate)
            }
            setSaving(false)
        } catch (error) {
            console.log(error)
        } finally{
            setSaving(false)
        }
    }

    const changePassword = async() => {
       
        try {
            const res = await apiClient.patch(`/api/auth/updatePassword`,{
                newPassword:password,
                currentPass:currentPass
            })
            if(res.status === 201 || res.status === 200){
                setSuccessMsg(res.data.message)

            }
        } catch (error) {
            
        }
    }

    const testimonialsCount = userTestimonials?.length

    const limit = 10
    const projectLimit = 1

    const testiPercentage = Math.min((testimonialsCount / limit) * 100, 100);
    const ProjectPercentage = Math.min((userProjects?.length / projectLimit) * 100, 100);
    


    return(
        <>
        <div className="w-full  min-h-screen bg-slate-100 px-8 py-4">
            <h1 className="font-bold  text-3xl">Settings</h1>
            <div className="flex mt-5 md:flex-row flex-col gap-8">
            <div className="max-w-2xl w-full">
        <div className="w-full border border-gray-200 rounded-2xl p-6 bg-white ">

<div className="flex items-center w-full justify-between">
  <div className="mb-6">
    <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
    <p className="text-sm text-gray-500">Update your photo and personal details.</p>
  </div>
        <button
  type="button"
  onClick={() => setOpen(!open)}
  className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 hover:border-red-300 transition cursor-pointer"
>
  Logout
</button>
  </div>

  {open && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
        <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl space-y-5">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
             Logout
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Are you sure you want to logout? This action cannot be undone.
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
              onClick={() => logout()}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )}

  <div className="flex items-center gap-5 pb-6 border-b border-gray-100">
    {user?.avatar ? (
      <Image
        src={user.avatar}
        alt="avatar"
        width={80}
        height={80}
        className="w-20 h-20 rounded-full object-cover border border-gray-200"
      />
    ) : (
      <div className="w-20 h-20 rounded-full bg-gray-900 text-white uppercase flex items-center justify-center text-xl font-semibold">
        {user?.userName?.slice(0, 2) || "US"}
      </div>
    )}

    <div className="flex flex-col gap-1.5">
      <input
        type="file"
        id="avatar-upload"
        accept="image/*"
        className="hidden"
        onChange={(e: any) => handleFileUpload(e)}
      />
      <label
        htmlFor="avatar-upload"
        className="inline-block w-fit px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 cursor-pointer transition"
      >
        Change Photo
      </label>
      <p className="text-xs text-gray-400">JPG, PNG or WebP. Max 2MB.</p>
    </div>
  </div>


  <div className="mt-6 space-y-4">
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">Username</label>
      <input
        type="text"
        value={name}
        onChange={(e: any) => setName(e.target.value)}
        placeholder="Enter your name"
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition"
      />
    </div>

   
  </div>

  <div className="mt-6 flex justify-end">
    <button onClick={(e:any) => {
        e.preventDefault()
        handleSubmit()
    }}
      type="button"
      className="px-5 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 cursor-pointer transition"
    >
      {saving ? "Saving..." :"Save Changes"}
    </button>
  </div>
</div>
<div className="flex flex-col border max-w-2xl bg-white shadow-sm border-gray-200 mt-5 p-4  rounded-xl">
  <h2 className="text-lg font-semibold">
    Change Password</h2>  
    <p className="text-gray-500 text-sm">Update your password here</p>

    <form className="flex flex-col  w-full">
        <div className="flex flex-col gap-1.5 ">
      <label className="text-sm font-medium text-gray-700">Current password</label>
      <div className="w-full flex items-center gap-2">
      <input
        type={showCurrPass ? "text" : "password"}
        value={currentPass}
        onChange={(e: any) => setCurrentPass(e.target.value)}
        placeholder="Enter your current password"
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2  focus:ring-gray-900/10 focus:border-gray-400 transition"
      />
      <button type="button" className="w-4 h-4 text-gray-600" onClick={(e:any) => {e.preventDefault()
        setShowCurrPass(!showCurrPass)}}>{showCurrPass ? <EyeClosed /> : <Eye />}</button>
        </div>
    </div>
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">New Password</label>
      <div className="w-full flex items-center gap-2">
      <input
        type={showPass ? "text" : "password"}
        value={password}
        onChange={(e: any) => setPassword(e.target.value)}
        placeholder="Enter the new password"
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition"
      />
      <button type="button" className="w-4 h-4 text-gray-600" onClick={(e:any) => {e.preventDefault()
        setShowPass(!showPass)}}>{showPass ? <EyeClosed /> : <Eye />}</button>
        </div>
      <div className="mt-6 flex justify-end items-end w-full">
    <button onClick={(e:any) => {
        e.preventDefault()
        changePassword()
    }}
      type="button"
      className="px-5 py-2.5 text-sm font-medium w-full text-white bg-gray-900 rounded-xl hover:bg-gray-800 cursor-pointer transition"
    >
      Update Password
    </button>
  </div>
    </div>
    </form>
     </div>
     </div>
    <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
  <div>
    {/* Header + Plan Badge */}
    <div className="flex items-start justify-between gap-2 pb-5 border-b border-gray-100">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Plan Details</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Your current active plan & usage.
        </p>
      </div>

      {user?.plan === "pro" ? (
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Pro
        </span>
      ) : (
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-200">
          Free
        </span>
      )}
    </div>

    {/* Usage Bars */}
    <div className="mt-5 space-y-5">
      {/* Projects Usage */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">Projects</span>
          <span className="text-gray-500 font-medium">
            {userProjects?.length || 0} /{" "}
            {user?.plan === "pro" ? "Unlimited" : projectLimit}
          </span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              user?.plan === "pro"
                ? "bg-emerald-500"
                : ProjectPercentage >= 100
                ? "bg-red-500"
                : "bg-gray-900"
            }`}
            style={{
              width: user?.plan === "pro" ? "100%" : `${ProjectPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* Testimonials Usage */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">Testimonials</span>
          <span className="text-gray-500 font-medium">
            {testimonialsCount || 0} /{" "}
            {user?.plan === "pro" ? "Unlimited" : 10}
          </span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              user?.plan === "pro"
                ? "bg-emerald-500"
                : testiPercentage >= 100
                ? "bg-red-500"
                : "bg-gray-900"
            }`}
            style={{
              width: user?.plan === "pro" ? "100%" : `${testiPercentage}%`,
            }}
          />
        </div>
      </div>
    </div>
  </div>

  {/* Upgrade CTA (Only for Free Plan) */}
  {user?.plan === "free" && (
    <Link
      href="/plans"
      className="mt-6 w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-xl hover:bg-gray-800 transition"
    >
      Upgrade to Pro
    </Link>
  )}
</div>
   
     </div>
            </div></>
    )
}