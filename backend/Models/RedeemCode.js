const mongoose = require('mongoose')

const Schema = mongoose.Schema

const RedeemCodeSchema = new Schema({
    code:{
        type:String,
        unique:true,
        trim:true,
        required:true
    },
    isUsed:{
        type:Boolean,
        default:false
    },
    usedAt:{
        type:Date,
        default:null
    },
    usedBy:{
        type:Schema.Types.ObjectId,
        ref:"User",
        default:null
    }
},{timestamps:true})


module.exports = mongoose.model("RedeemCode", RedeemCodeSchema)