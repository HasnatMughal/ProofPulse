"use client";

import DashboardSmallCard from "@/components/DashboardSmallCard";
import Input from "@/components/Input";
import ProjectListItem from "@/components/ProjectListItem";
import { apiClient } from "@/lib/apiClient";
import getUser from "@/lib/getUser";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [testimonialsCount, setTestimonialCount] = useState<number>(0);
  const [searchValue, setSearchValue] = useState<string>("");
  const [projects, setProjects] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const userData = await getUser();
      if (!userData?._id) {
        router.push("/login");
      }
      setUser(userData);
    };
    checkAuth();
  }, [router]);

  const getTestimonialsCount = async () => {
    try {
      const res = await apiClient.get("/api/testimonials/getAllTestimonials");
      setTestimonialCount(res.data.testimonials?.length || 0);
    } catch (error) {
      console.error(error);
    }
  };

  const getProjects = async () => {
    try {
      const res = await apiClient.get("/api/projects/getUserProjects");
      setProjects(res.data.projects || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getTestimonialsCount();
    getProjects();
  }, []);

  // Real-time search filter
  const filteredProjects = projects.filter((project) =>
    project.projectName?.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-slate-50/70">
      {/* Top Search & Action Bar */}
      <div className="bg-white border-b border-gray-200/80 px-6 py-4  top-0 z-10">
        <div className="max-w-6xl mx-auto flex md:flex-row flex-col items-center justify-between gap-4">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center flex-1 max-w-md gap-2"
          >
            <Input
              text={searchValue}
              onChangeFn={(e: any) => setSearchValue(e.target.value)}
              readonly={false}
              placeholder="Search projects by name..."
              className="w-full"
              type="text"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-white text-sm font-medium rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Search
            </button>
          </form>

          <button
            onClick={() => router.push("/projects")}
            className="bg-slate-900 w-full justify-center hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Welcome Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Track your active projects and collected customer testimonials.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <DashboardSmallCard
            title="Total Testimonials"
            count={testimonialsCount}
          />
          <DashboardSmallCard
            title="Active Projects"
            count={projects.length}
          />
        </div>

        {/* Recent Projects Card */}
        <section className="bg-white border border-gray-200/80 rounded-2xl p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-gray-900">
                Recent Projects
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Click on any project to manage its reviews and embed code
              </p>
            </div>
            <span className="text-xs font-medium flex items-center justify-center text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              {filteredProjects.length} Total
            </span>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="flex flex-col gap-3">
              {filteredProjects.map((project) => (
                <div
                  key={project._id}
                  onClick={() => router.push(`/projects/${project._id}`)}
                >
                  <ProjectListItem
                  id={project._id}
                    title={project.projectName}
                    createdAt={project.createdAt}
                    status="active"
                   
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border border-dashed border-gray-200 rounded-xl">
              <p className="text-sm text-gray-500">No projects found.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}