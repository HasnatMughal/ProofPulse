'use client'

import { apiClient } from "@/lib/apiClient"
import getUser from "@/lib/getUser"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Settings(){
    const [name, setName] = useState('')
    const [userAvatar, setUserAvatar] = useState('')
    const [password, setPassword] = useState('')
    const [currentPass, setCurrentPass] = useState('')
    const router = useRouter()
    const [successMsg, setSuccessMsg] = useState('')
    const [error, setError] = useState('')
    const [user, setUser] = useState<any>()

    useEffect(() => {
       ( async function getUserData(){
           const userData = await getUser()
           setUser(userData)
        } )()
    }, [])

    console.log(user)

    const handleSubmit = async() => {
        try {
            let imageUrl = ''

        if(userAvatar){
            const formData = new FormData()
            formData.append('file', userAvatar)
            formData.append('upload_preset',process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string)

             const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,{
                method:"POST",
                body:formData,})

                const cloudData = await cloudRes.json()
            imageUrl = cloudData.secure_url;
        }
            const res = await apiClient.patch(`/api/auth/updateData`,{
                userName:name,
                avatar:userAvatar,
                id:user._id
            })
            if(res.status === 200 || res.status === 201){
                router.refresh()
            }
        } catch (error) {
            
        }
    }

    const changePassword = async() => {
       
        try {
            const res = await apiClient.patch(`/api/auth/updatePassword`,{
                newPassword:password,
                currentPass:currentPass
            })
            if(res.status === 201 || res.status === 200){
                setSuccessMsg(res.data.message)

            }
        } catch (error) {
            
        }
    }

    


    return(
        <>
        <div>
            Hi this is setting</div></>
    )
}