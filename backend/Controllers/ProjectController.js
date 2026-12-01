const mongoose = require('mongoose')
const Project = require('../Models/Project')
const Testimonial = require('../Models/Testimonial')
const User = require('../Models/User')


async function createProject(req,res){
    try {
        const {projectName, description, slug} = req.body

    if(!projectName || !slug){
        return res.status(400).json({message:"This field can not be empty."})
    }
    
    const cleanSlug = slug.trim().toLowerCase().replace(/\s+/g, '-')
    
    const existingProject = await Project.findOne({slug:cleanSlug})

    if(existingProject){
       return res.status(400).json({message:"Project with this URL slug already exists."})
    }

    const user = await User.findById(req.user._id)

    if(!user){
        return res.status(404).json({message:"User not found"})
    }

    const userPlan = user?.plan

    const projectCount = await Project.countDocuments({userId:user._id})

    if(userPlan === "free" && projectCount >= 1){
        return res.status(403).json({message:"You are only allowed to create one project in the free tier."})
    }

    const newProject = await Project.create({
        projectName, userId:req.user._id, description, slug:cleanSlug
    })

    return res.status(201).json({message:"Project created successfully", projectData:newProject})
    } catch (error) {
        res.status(500).json({message:"Server error in Project"})
    }
}

async function getUserProjects(req,res){
    try {
        const projects = await Project.find({userId:req.user._id}).sort()
        return res.status(200).json({message: "Success", projects})
        
    } catch (error) {
        res.status(500).json({errorMsg:error.message})
    }
}

async function getProjectBySlug(req,res){
    try {
        const project = await Project.findOne({slug:req.params.slug})
        
        if(!project){
            return res.status(404).json({ message: "Project not found" })
        }

       return res.status(200).json({message:"Here is your project", project})

    } catch (error) {
        res.status(500).json({errorMsg:error.message})
    }
}

async function deleteProject(req,res){
    try {
       const userId = req.user._id
       const projectId = req.params.projectId

       const project = await Project.findById(projectId)
       
       if(!project){
        return res.status(404).json({message:"Project not found"})
       }

       if(project.userId.toString() !== userId.toString()){
        return res.status(401).json({message:"Unauthorized"})
       }

       
       const deletingTestismonials = await Testimonial.deleteMany({projectId})
       
       await project.deleteOne()

       res.status(200).json({message:"Project deleted successfully"})
       
       
       
    } catch (error) {
        res.status(500).json({message:"Server error in deleting project"})
    }
}

async function getProjectById(req,res){
    const projectId = req.params.id
    console.log(projectId)

    if(!projectId){
     return res.status(404).json({message:"Project not found"})

    }

    const project = await Project.findById(projectId)

     if(!project){
        return res.status(404).json({message:"Project not found"})
       }

    return res.status(200).json({message:"Project Found",project:project})

 }

module.exports = {
    createProject,
    getUserProjects,
    getProjectBySlug,
    deleteProject,
    getProjectById
}