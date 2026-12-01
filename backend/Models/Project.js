const mongoose = require('mongoose')

const Schema = mongoose.Schema

const ProjectSchema = new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    projectName:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    slug:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    }  
},{timestamps:true})

module.exports = mongoose.model('Project',ProjectSchema)