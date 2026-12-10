'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import { Star, Stars } from "lucide-react"
import { apiClient } from "@/lib/apiClient"
import { useRouter } from "next/navigation"

export default function createProject(){
    const router = useRouter()
    const [projectName, setProjectName] = useState('')
    const [projectDesc, setProjectDesc] = useState('')
    const [slug, setSlug] = useState('')
    const [autoSlug, setAutoSlug] = useState('')
    const [user, setUser] = useState<any>({})
    const [projectCount, setProjectCount] = useState()
    const [creating, setCreating] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    


    const checkUserPlan = async( )=> {
        try {
            const res = await apiClient.get(`/api/auth/me`)
            const currentUser = res?.data?.user
            setUser(currentUser)
           
            const projectRes = await apiClient.get(`/api/projects/getUserProjects`)
            const count = projectRes?.data?.projects.length
            setProjectCount(count)
            

             if(currentUser.plan === 'free' && count >= 1){
        router.push('/plans')
        }
        
    } catch (error) {
        
    }
}

useEffect(() => {
    checkUserPlan()
    console.log(user?.plan , projectCount)
       
    },[])


    

    function createAutoSlug(name:any){
       
            const customSlug = name.toLowerCase().trim()
            setAutoSlug(customSlug)
        
    }


    const handleSubmit = async() => {
        if(projectName === '' || projectDesc === ''){
            setErrorMsg("This field must not be empty")
            return
        }

        setCreating(true)

        try {
            const res = await apiClient.post('/api/projects/createProject',{projectName:projectName, description:projectDesc, slug: slug? slug : autoSlug} )
            console.log(res)
            if(res.status === 200 || res.status === 201){
                router.push(`/projects/${res.data.projectData._id}`)
            }
        } catch (error) {
            console.log(error)
        } finally{
            setCreating(false)
        }
    }

    return(
        <div className="px-4 mx-auto w-full min-h-screen mt-10">
            <div className="grid md:grid-cols-2 gap-4">
            <div className="flex flex-col items-start bg-white border shadow-lg border-gray-200 rounded-2xl w-full p-8">
                <h1 className="text-3xl font-semibold">Create new project</h1>
                <p className="text-gray-600">Set up your new testimonial collection campaign</p>
                <form action="" onSubmit={(e) => {
                    e.preventDefault()
                    handleSubmit()
                }} className="flex flex-col items-start w-full mt-5 gap-4">
                    <div className="flex flex-col items-start w-full">
                        <p>Enter the project name</p>
                        <input type="text" value={projectName} onChange={(e:any) =>
                             {setProjectName(e.target.value)
                                createAutoSlug(e.target.value)
                             }
                             } className="px-4 py-2 rounded-xl w-full min-w-72 border border-gray-300 focus:outline-none" placeholder="e.g. Acme Corp launch" />
                    </div>
                     <div className="flex flex-col items-start w-full">
                        <p>Custom project slug</p>
                        <input  value={slug} onChange={(e:any) => {
                            setSlug(e.target.value)}} className="px-4 py-2 rounded-xl w-full min-w-72 border border-gray-300 focus:outline-none" placeholder={`Write a custom project slug for your URL. e.g. ${autoSlug}`} />
                    </div>
                    <div className="flex flex-col items-start w-full">
                        <p>Project description/ Sweet Message</p>
                        <textarea  value={projectDesc} onChange={(e:any) => {setProjectDesc(e.target.value)}} className="px-4 min-h-36 py-2 rounded-xl w-full min-w-72 border border-gray-300 focus:outline-none" placeholder="Sweet message written for your clients" />
                    </div>
                   
                    <div className="flex gap-2 items-center self-end justify-end w-full">
                        <button className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-2 rounded-xl " type="submit">{creating ? <p>Creating Project </p> : "Create project"}</button>
                        <Link href={'/projects'} className="bg-red-600 rounded-xl px-3 py-2 text-white hover:bg-red-800 ">Cancel</Link>
                    </div>
                    
                </form>
            </div>
            <div className="bg-gray-300 md:block hidden w-full rounded-2xl p-16 ">
                <div className="bg-white mx-auto p-4 shadow-md rounded-2xl border border-gray-300 flex flex-col items-center min-h-96">
                    <p className="bg-green-300 text-green-700 px-2 rounded-lg ">Live Preview</p>

                    <div className="flex flex-col justify-center">
                        <h2 className="text-3xl font-semibold text-center">{projectName}</h2>
                        <p className="text-sm text-center">{projectDesc}</p>
                        
                    </div>
                </div>

            </div>
        </div>
        </div>
        
    )
}