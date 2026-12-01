const mongoose = require('mongoose')

const Schema = mongoose.Schema

const TestimonialSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    projectId: {
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Project'
    },
    clientName:{
        type:String,
        required:true
    },
    clientProfilePic:{
        type:String
    },
   
    clientRole:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true
    },
    review:{
        type:String,
        required:true
    },
    isApproved:{
        type:Boolean,
        default:false
    }


},{timestamps:true})

module.exports = mongoose.model("Testimonial", TestimonialSchema)