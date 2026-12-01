const jwt = require('jsonwebtoken')

function verifyToken(req,res,next){
    const token = req.cookies.token

    if(!token){
        res.status(401).json({message:"Unauthorized! Please log in."})
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET )
        req.user = decoded
        next()

    } catch (error) {
        res.status(500).json({message:"Invalid or expired Token."})
    }

}

module.exports = verifyToken