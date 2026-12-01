const User = require('../Models/User')
const RedeemCode = require('../Models/RedeemCode')


async function validateRedeem(req,res){
    try {
        const {code, userId} = req.body

        const currentUser = await User.findById(userId)

        if(!currentUser){
            res.status(404).json({message:"User not found"})
        }

        if(currentUser.plan === 'pro'){
            return res.status(401).json({message:'You already have pro version.'})
        }

        const findingCode = await RedeemCode.findOneAndUpdate({code, isUsed:false},{isUsed:true, usedBy:userId, usedAt:Date.now()})

        if(!findingCode){
            return res.status(404).json({message:"Invalid code"})
        }

       await currentUser.updateOne({plan:'pro'})

    return res.status(200).json({message:"Redeem Code applied successfully."})



        
    } catch (error) {
        res.status(401).json({error:error})
    }
}

module.exports = {
    validateRedeem
}