const express = require('express')
const {
     createTestimonial,
        getTestimonialsForProject,
        approveTestimonial,
        getApprovedTestimonials,
        deleteTestimonial,
        getAllTestimonials
} = require('../Controllers/TestimonialController')
const verifyToken = require('../middlewares/verifyToken')

const TestimonialRouter = express.Router()

TestimonialRouter.post('/:projectId/createTestimonial', createTestimonial)

TestimonialRouter.get('/getTestimonial/:projectId',  verifyToken,getTestimonialsForProject)

TestimonialRouter.patch('/approveTestimonial/:testimonialId',  verifyToken,approveTestimonial)

TestimonialRouter.get('/getApprovedTestimonials/:slug', getApprovedTestimonials)

TestimonialRouter.delete('/deleteTestimonial/:testimonialId',verifyToken, deleteTestimonial)

TestimonialRouter.get('/getAllTestimonials', verifyToken, getAllTestimonials)



module.exports = TestimonialRouter








