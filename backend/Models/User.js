const mongoose = require('mongoose')

const Schema = mongoose.Schema

const UserSchema = new Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    plan:{
        type:String,
        enum:['free', 'pro'],
        default:'free'
    },
    avatar:{
        type:String,
        default:""
    }
})

module.exports = mongoose.model('User', UserSchema)