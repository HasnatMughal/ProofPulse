"use client"

import Input from "@/components/Input"
import Logo from "@/components/Logo"
import LogoDark from "@/components/LogoDark"
import { apiClient } from "@/lib/apiClient"
import Link from "next/link"
import { redirect, useRouter } from "next/navigation"
import { useState } from "react"

export default function SignUp(){
    const [userName, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [resMsg, setResMsg] = useState('')
    const [showMsg, setShowMsg] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    const router = useRouter()

    const handleSubmit = async() => {
        if(userName === '' || email === '' || password === ''){
            setErrorMsg("Fields are empty.Please fill all the fields")
            setTimeout(() => {
                setErrorMsg('')
            },2000)
            return
        }
        setLoading(true)
        try {
            const res = await apiClient.post('/api/auth/signup', {userName,email, password})
            console.log(res)
            if(res.status === 201){
                setShowMsg(true)
                setTimeout(() => {
                    router.push('/login')
                }, 2000)
            }
        } catch (error) {
            setErrorMsg('Something went wrong')

        } finally{
            setLoading(false)
        }
    }

    return(
        <div className="mx-auto w-full min-h-screen flex items-center justify-center bg-gray-300">
            <div className="bg-white dark:bg-[#121212]  w-full max-w-sm px-4 rounded-2xl shadow-xl flex flex-col py-12  gap-4 items-center border border-gray-100 dark:border-gray-800">
                <LogoDark />
                <form action="" className=" flex flex-col gap-4" onSubmit={(e) => {
                    e.preventDefault()
                    handleSubmit()
                }}>

              <div className="flex flex-col items-start">
                    <p>Username</p>
                    <Input text={userName} onChangeFn={(e:any) => setUserName(e.target.value) } readonly={false} className="" placeholder="Enter your username" type="text"/>
                </div>

                <div className="flex flex-col items-start">
                    <p>Email</p>
                    <Input text={email} onChangeFn={(e:any) => setEmail(e.target.value) } readonly={false} className="" placeholder="Enter your Email" type="email"/>
                </div>
                <div className="flex flex-col items-start">
                    <p>Password</p>
                    <Input text={password} readonly={false} className="" placeholder="Enter your Password" onChangeFn={(e:any) => setPassword(e.target.value)} type="password" />
                </div>
                <button type="submit" className="w-full px-4 text-white py-2 rounded-2xl bg-amber-400 hover:bg-amber-500">{loading === true ? "Registering" : "Register"}</button>
  </form>
  {errorMsg ? <p className="text-red-500">{errorMsg}</p> : ""}
                <p className="text-sm">Already have an account? <Link className="text-amber-400 hover:text-amber-500" href={"/login"}>Login</Link></p>
            </div>

        </div>
    )
}