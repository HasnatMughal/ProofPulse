'use client'

import { apiClient } from "@/lib/apiClient"
import getUser from "@/lib/getUser"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Settings(){
    const [name, setName] = useState('')
    const [userAvatar, setUserAvatar] = useState('')
    const [password, setPassword] = useState('')
    const [currentPass, setCurrentPass] = useState('')
    const router = useRouter()
    const [successMsg, setSuccessMsg] = useState('')
    const [error, setError] = useState('')
    const [user, setUser] = useState<any>()
    const [userProjects, setUserProjects] = useState<any>()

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
        })
    }, [])

 

    const handleSubmit = async() => {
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
        } catch (error) {
            console.log(error)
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

    


    return(
        <>
        <div className="w-full min-h-screen px-8 py-4">
            <h1 className="font-bold  text-3xl">Settings</h1>
            <div className="flex mt-5 gap-8">
            <div className="max-w-2xl w-full">
        <div className="w-full border border-gray-200 rounded-2xl p-6 bg-white ">

  <div className="mb-6">
    <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
    <p className="text-sm text-gray-500">Update your photo and personal details.</p>
  </div>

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
        onChange={(e: any) => setUserAvatar(e.target.files?.[0])}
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
      Save Changes
    </button>
  </div>
</div>
<div className="flex flex-col border max-w-2xl  border-gray-200 mt-5 p-4  rounded-xl">
  <h2 className="text-lg font-semibold">
    Change Password</h2>  
    <p className="text-gray-500 text-sm">Update your password here</p>

    <form className="flex flex-col  w-full">
        <div className="flex flex-col gap-1.5 ">
      <label className="text-sm font-medium text-gray-700">Current password</label>
      <input
        type="text"
        value={currentPass}
        onChange={(e: any) => setCurrentPass(e.target.value)}
        placeholder="Enter your current password"
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2  focus:ring-gray-900/10 focus:border-gray-400 transition"
      />
    </div>
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">New Password</label>
      <input
        type="text"
        value={password}
        onChange={(e: any) => setPassword(e.target.value)}
        placeholder="Enter the new password"
        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition"
      />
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
     <div className="w-full flex max-w-sm flex-col  ">
        <div className="border border-gray-100 rounded-xl p-4 ">
            <h2 className="text-lg font-semibold text-gray-900 ">
                Plan Details
            </h2>
            <p className="text-gray-500 text-sm">View the details of your current active plan.</p>
            <div className="flex flex-col items-start">
                <p>Current Plan: {user?.plan === 'free' ? <span className="text-amber-700">Free</span> : <span className="text-green-700">Free</span> }</p>
            </div>
        </div>
     </div>
     </div>
            </div></>
    )
}