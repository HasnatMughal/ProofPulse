const Project = require('../Models/Project')
const Testimonial = require('../Models/Testimonial')
const mongoose = require('mongoose')
const User = require('../Models/User')

async function createTestimonial(req,res){
   try {
       const {clientName, clientProfilePic, clientRole, rating,review} = req.body
       
       if(!clientName || !clientRole || !rating || !review){
           return res.status(400).json({message:"This field can not be empty."})
        }
        
        const project = await Project.findOne({_id:req.params.projectId})
        
        const userId = project.userId
     if(!project){
        return res.status(404).json({message:"Project not found"})
     }

     if(rating < 1 || rating > 5){
       return res.status(400).json({message:"Rating can not be more than 5 stars"})
     }

     const testimonial = await Testimonial.create({
        clientName, clientProfilePic, clientRole, rating,review, projectId:req.params.projectId,userId:userId
     })

     res.status(201).json({message:"Testimonial given", testimonial})

   } catch (error) {
    res.status(500).json({message:error.message})
   }
}

async function getTestimonialsForProject(req,res){
    try {
        const projectId = req.params.projectId
        const userId = req.user._id

        const project = await Project.findOne({_id:projectId})

        if(!project){
            return res.status(404).json({message:"Project not found"})
        }

        if(userId.toString() !== project.userId.toString()){
            return res.status(401).json({message:"Unauthorized"})
        }

        const testimonials = await Testimonial.find({projectId:projectId})

        return res.status(200).json({message:"Testimonial get success", testimonials})
    } catch (error) {
        res.status(500).json({message: "Server error"})
    }
}

async function approveTestimonial(req,res){
    try {
        const testimonialId = req.params.testimonialId
        const userId = req.user._id

        const user = await User.findById(userId)

        if(!user){
           return res.status(404).json({message:"User not found"})
        }

        const userPlan = user?.plan
        
        const testimonial = await Testimonial.findById(testimonialId)

         if(!testimonial){
          return  res.status(404).json({message: "Testimonial not found."})
        }

        const project = await Project.findById(testimonial?.projectId)

        if(!project){
            return res.status(404).json({message : "Project not found."})
        }

        if(user?._id.toString() !== project.userId.toString()){
            res.status(403).json({message:"bad request."})
        }


        if(userPlan === 'free' && testimonial.isApproved === false){
            const testimonialsCount = await Testimonial.countDocuments({projectId :project._id, isApproved: true})

            if(testimonialsCount >= 10){
                return res.status(403).json({message:"Only 5 testimonials are allowed in the free tier."})
            }
        }
       

        testimonial.isApproved = !testimonial.isApproved

        await testimonial.save()

        res.status(202).json({message:"Status updated"})

        
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}

async function getApprovedTestimonials(req,res){
    try {
        const slug = req.params.slug

        const project = await Project.findOne({slug})

        if(!project){
           return res.status(404).json({message:"Project not found"})
        }

        const user = await User.findById(project.userId)

        if(!user){
           return res.status(404).json({message:"User not found"})
        }



        const userPlan = user?.plan
        
        const showBranding = userPlan === 'free' ? true : false

       const projectId =  project._id

        
        const testimonials = await Testimonial.find({projectId, isApproved:true})

        res.status(200).json({message:"Here are approved testimonials", testimonials, slug, showBranding})


        
    } catch (error) {
        res.status(500).json({message:"Server error"})
    }
}

async function deleteTestimonial(req,res){
    try {
        const testimonialId = req.params.testimonialId
        const testimonial = await Testimonial.findById(testimonialId)

        if(!testimonial){
           return res.status(404).json({message:"Not found"})
        }
        const projectId = testimonial.projectId

        const project = await Project.findById(projectId)

         if(!project){
           return res.status(404).json({message:"Project not found"})
        }

        const userId = project.userId

        if(req.user._id.toString() !== userId.toString()){
           return res.status(401).json({message:"Unauthorized"})
        }

        const deletingTestimonial = await Testimonial.findByIdAndDelete(testimonialId)

        res.status(200).json({message:"Testimonial deleted successfully"})
    } catch (error) {
        res.status(500).json({message:"Server error in deleting testimonial."})
    }
}

async function getAllTestimonials(req,res){
    try {
        const userId = req.user._id

        if(!userId){
           return res.status(401).json({message:"Unauthorized"})
        }

        const testimonials = await Testimonial.find({userId:userId})

       return res.status(200).json({message:"Here are all the testimonials of the user", testimonials:testimonials})

        
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports = {
    createTestimonial,
    getTestimonialsForProject,
    approveTestimonial,
    getApprovedTestimonials,
    deleteTestimonial,
    getAllTestimonials
}