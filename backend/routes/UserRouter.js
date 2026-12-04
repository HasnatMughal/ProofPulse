const mongoose = require('mongoose')
const User = require('../Models/User')
const express = require('express')
const { signUp, login, updateData, updatePassword, logout } = require('../Controllers/authController')
const verifyToken = require('../middlewares/verifyToken')

const router = express.Router()

router.post('/signUp',signUp )

router.post('/login', login)

router.get('/me', verifyToken ,async(req,res) => {
    try {
        const user = await User.findById(req.user._id).select('-password')
        res.status(200).json({user})

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

router.patch('/updateData', verifyToken, updateData)
router.patch('/updatePassword', verifyToken, updatePassword)

router.post('/logout', verifyToken, logout)


module.exports = router