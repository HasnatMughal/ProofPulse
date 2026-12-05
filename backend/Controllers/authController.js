const mongoose = require('mongoose')
const express = require('express')
const User = require('../Models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function signUp(req, res){
    try {
        const {userName, email, password} = req.body

    const existingUser = await User.findOne({email:email})

    if(existingUser){
       return res.status(400).json({error:"User already exists"})
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({userName, email, password:hashedPassword})

    return res.status(201).json({message:"User registered successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

async function login(req, res){
    try {
        const {email, password} = req.body
        console.log(req)

        const existingUser = await User.findOne({email})

        if(!existingUser){
            return res.status(404).json({message:"User not registered. Sign up first"})
        }

        const compare = await bcrypt.compare(password, existingUser.password)

        if(!compare){
           return res.status(401).json({message:"Invalid credentials"})
        }


        const token = jwt.sign({_id:existingUser._id}, process.env.JWT_SECRET,{expiresIn:"14d"} )

        const isProd = process.env.NODE_ENV === "production";

        res.cookie("token", token, {
            httpOnly:true,
            maxAge:14*24*60*60*1000,
            secure:isProd,
            sameSite: isProd ? "none" : "lax",
            path:"/"
        })
        

        res.status(200).json({message:"Login success.", email:existingUser.email, userName:existingUser.userName})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

async function updateData(req,res){
    try {
        const {avatar, userName} = req.body
        const id = req.user._id

        if(!id){
            return res.status(404).json({message:"User not found"})
        }

        const updateData = {}

        if(avatar){
            updateData.avatar = avatar
        }
        if(userName){
            updateData.userName = userName
        }

        const userUpdate = await User.findByIdAndUpdate(id, updateData, {new:true}).select('-password')

        res.status(201).json({message:"Profile updated", userUpdate})

    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

async function updatePassword(req,res){
    try {
        const {password, currentPass} = req.body
        const id = req.user._id

       if(!id){
        return res.status(401).json({message:"Unauthorized."})
       }

        const user = await User.findById(id)

         if(!user){
           return res.status(404).json({message:"User not found."})
        }

        if(!password || !currentPass){
           return res.status(400).json({message:"Enter the password."})
        }

        const comparingOldPass = await bcrypt.compare(currentPass, user.password)

        if(!comparingOldPass){
          return  res.status(400).json({message:"Wrong Password"})
        }

        if(currentPass === password){
           return res.status(400).json({message:"Old and new passwords must not be same"})
        }

        const newHashedPass = await bcrypt.hash(password, 10)

        const updatingPass = await User.findByIdAndUpdate(id,{password:newHashedPass}, {new:true})

        res.status(201).json({message:"Password updated"})

        
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

function logout(req, res) {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
    });

    return res.status(200).json({ message: "Logout success" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Logout failed" });
  }
}

module.exports = {
    signUp,
    login,
    updateData,
    updatePassword,
    logout
}
