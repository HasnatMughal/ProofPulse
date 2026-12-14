'use client'

import ProjectCard from "@/components/ProjectCard"
import { apiClient } from "@/lib/apiClient"
import { FolderPlus, Plus, Search } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Projects(){
const [projects, setProjects] = useState<any | null>([])
const [searchQuery, setSearchQuery] = useState<any | null>('')
const router = useRouter()


const fetchProducts = async() => {
    try {
        const res = await apiClient.get('/api/projects/getUserProjects')
        console.log(res)
        setProjects(res?.data?.projects)
    } catch (error) {
        
    }
}
useEffect(() => {
    fetchProducts()
}, [])

const filteredProjects = projects?.filter((project:any) => {
   return project.projectName?.toLowerCase().includes(searchQuery.toLowerCase())
})
return(
    <div className="min-h-screen px-4  md:mx-auto w-full">
        <div className="flex md:flex-row  flex-col gap-4 md:justify-between items-start md:items-center mt-10">
            <div className="flex flex-col items-start">
            <h1 className="text-3xl font-bold">Projects</h1>
                <p className="text-gray-400">Manage your client feedback and workflows.</p>
            </div>
           <button
            onClick={() => router.push("/projects/createProject")}
            className="bg-slate-900 w-full justify-center hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer max-w-sm"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>

        <div className="flex justify-start mt-5 md:justify-end w-full items-center">
            <div className="flex flex-col sm:flex-row w-full items-center justify-between gap-4">
          <form className="relative w-full sm:w-96" onSubmit={(e) => e.preventDefault()}>
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </form>

        </div>
    </div>
    
        {filteredProjects.length > 0 ?
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
        {
        filteredProjects.map((project:any) => {
            return(
                <li key={project._id}>
                    <ProjectCard name={project.projectName} id={project._id} description={project.description} slug={project.slug}/>
                </li>
            )
        }) }
        </div>
        : <div className="w-full flex flex-col items-center justify-center text-center bg-white border border-slate-200/90 rounded-2xl py-14 px-6 mt-10">
  <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4">
    <FolderPlus className="w-5 h-5" />
  </div>

  <h3 className="text-base font-semibold text-slate-900">
    No projects found
  </h3>

  <p className="text-sm text-slate-500 mt-1 max-w-sm">
    Create your first project to start collecting testimonials and sharing your Wall of Love.
  </p>

  <button
    type="button"
    onClick={() => router.push("/projects/createProject")}
    className="mt-5 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer shadow-xs w-full sm:w-auto max-w-xs"
  >
    <Plus className="w-4 h-4" />
    <span>New Project</span>
  </button>
</div> }
    
    
    </div>
)

}