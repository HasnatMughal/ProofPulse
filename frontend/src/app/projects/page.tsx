'use client'

import ProjectCard from "@/components/ProjectCard"
import { apiClient } from "@/lib/apiClient"
import { Search } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Projects(){
const [projects, setProjects] = useState<any | null>([])
const [searchQuery, setSearchQuery] = useState<any | null>('')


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
            <Link href={"/projects/createProject"} className="bg-slate-800 hover:bg-slate-900 px-4 rounded-xl text-white py-3">Create new project</Link>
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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
        {filteredProjects &&  filteredProjects.map((project:any) => {
            return(
                <li key={project._id}>
                    <ProjectCard name={project.projectName} id={project._id} description={project.description} slug={project.slug}/>
                </li>
            )
        }) }
    </div>
    </div>
)
}