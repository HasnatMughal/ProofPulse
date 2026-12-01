const jwt = require('jsonwebtoken')
const User = require('../Models/User')

async function requireAuth(req,res,next){
    try {
        const {authorization} = await req.headers

    if(!authorization){
        return res.status(401).json({error: "Unauthorized"})
    }
        const token = authorization.split(' ')[1]
        const jwtVerify = jwt.verify(token, process.env.JWT_SECRET)
        const {_id} = jwtVerify

        req.user = await User.findOne({_id}).select('_id')

        if(!req.user){
            return res.status(401).json({message:"User not found/Unauthorized"})
        }

        next()
        
    } catch (error) {
        res.status(401).json({message:"Bad request"})
    }
}

module.exports = requireAuth