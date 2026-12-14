"use client"

import Input from "@/components/Input"
import Logo from "@/components/Logo"
import LogoDark from "@/components/LogoDark"
import { apiClient } from "@/lib/apiClient"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Login(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')


    const handleSubmit = async() => {
        if(email === '' || password === ''){
            setErrorMsg('Fields are empty.Please fill all the fields')
            setTimeout(() => {
                setErrorMsg('')
            },2000)
            return
        }
        setLoading(true)
        try {
            const res = await apiClient.post('/api/auth/login', {email, password})
            console.log(res)
            if(res.status === 200){
                router.push('/dashboard')
            }
            setLoading(false)
        } catch (error) {
            setErrorMsg("Login failed")
        }finally{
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
                    <p>Email</p>
                    <Input text={email} onChangeFn={(e:any) => setEmail(e.target.value) } readonly={false} className="" placeholder="Enter your Email" type="email"/>
                </div>
                <div className="flex flex-col items-start">
                    <p>Password</p>
                    <Input text={password} readonly={false} className="" placeholder="Enter your Password" onChangeFn={(e:any) => setPassword(e.target.value)} type="password" />
                </div>
                <button type="submit" className="w-full px-4 text-white py-2 rounded-2xl bg-amber-400 hover:bg-amber-500">{loading === true ? "Logging in..." : "Login" }</button>
  </form>
  {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
                <p className="text-sm">Don't have an account? <Link className="text-amber-400 hover:text-amber-500" href={"/signup"}>Register now</Link></p>
            </div>

        </div>
    )
}