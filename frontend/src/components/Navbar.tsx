"use client"

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Logo from './Logo'
import { LayoutDashboardIcon, Layers, MessageSquareQuote, Heart, SlidersHorizontal, Crown, XIcon } from 'lucide-react'
import getUser from '@/lib/getUser'
import Image from 'next/image'

function Navbar() {
    const pathName = usePathname()
    const [user, setUser] = useState<String | any>(null)
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)


    useEffect(() => {



        const checkAuth = async () => {

            if (pathName === "/login" || pathName === "/signup" || pathName.startsWith('/testimonials/submit') || pathName.startsWith('/embed') || pathName === '/') {
                return
            }
            const userData = await getUser()

            if (!userData?._id) {
                router.push('/login')
            }
            setUser(userData)


        }


        checkAuth()
    }, [router, pathName])

    

    console.log(user)
    if (pathName === "/login" || pathName === "/signup" || pathName.startsWith('/testimonials/submit') || pathName.startsWith('/embed') || pathName === "/") {
        return null
    }


    return (
        <>
            <div className='flex md:hidden  items-center bg-gray-900 px-4 w-full justify-between'>
                <Logo />
                {isOpen ? <XIcon className='text-white' onClick={() => setIsOpen(!isOpen)} /> : <SlidersHorizontal className='text-white' onClick={() => setIsOpen(!isOpen)} />}
            </div>

            {isOpen ? <div className='   flex md:hidden top-0 border-r border-gray-200 bg-gray-900  text-sm w-full  items-start  py-4  flex-col   gap-2 text-white'>



                <ul className='flex  px-4 flex-col border-b border-gray-200 w-full '>
                    <Link className={`flex ${pathName.startsWith('/dashboard') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} w-full hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/dashboard"}><LayoutDashboardIcon width={"20px"} />  Dashboard</Link>
                    <Link className={`flex w-full ${pathName.startsWith('/projects') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center `} href="/projects"><Layers width={"20px"} /> Projects</Link>
                    <Link className={`flex w-full ${pathName.startsWith('/testimonials') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/testimonials"}><MessageSquareQuote width={"20px"} /> Testimonials</Link>
                    {user?.plan === 'free' && <Link className={`flex w-full ${pathName.startsWith('/plans') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/plans"}><Crown width={"20px"} />Upgrade to Pro</Link>}
                    <Link className={`flex  w-full hover:bg-gray-200 ease-in-out duration-200 transition-all ${pathName.startsWith('/settings') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''}  hover:text-gray-800 p-2 gap-2 items-center`} href={"/settings"}><SlidersHorizontal width={"20px"} /> Settings</Link>
                </ul>
                <div className='flex gap-2 items-center  self-start p-2 border-white/10 w-full'>
                    <div className='flex items-center gap-2'>
                       {user?.avatar ? <Image src={user?.avatar} alt='user-pic' width={48} height={48} className='rounded-full w-12 h-12 object-cover shrink-0' />  :  <div className='w-12 h-12 flex items-center justify-center bg-gray-800 text-white rounded-full border border-gray-200'>{user?.userName?.slice(0, 2).toUpperCase()}</div>}
                        <div>
                            <h2 className='font-semibold capitalize '>{user?.userName}</h2>
                            <p className='text-gray-400 text-xs'>{user?.email}</p>
                        </div>
                        <div className='flex items-center p-4'> {user?.plan === 'free' ? <p className='rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 text-[11px] font-medium '>Free</p> : user?.plan === 'pro' && <p className='rounded-full bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-0.5 text-[11px] font-medium'>Pro</p>}
                        </div>
                    </div>
                </div>
            </div> : ''}

            <div className=' max-w-72 sticky hidden md:flex top-0 h-screen  border-r border-gray-200 bg-gray-900  text-sm w-full flex-col justify-start gap-2 text-white'>
                <Logo />



                <ul className='flex flex-col items-start px-4  justify-start'>
                    <Link className={`flex ${pathName.startsWith('/dashboard') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} w-full hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/dashboard"}><LayoutDashboardIcon width={"20px"} />  Dashboard</Link>
                    <Link className={`flex w-full ${pathName.startsWith('/projects') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center `} href="/projects"><Layers width={"20px"} /> Projects</Link>
                    <Link className={`flex w-full ${pathName.startsWith('/testimonials') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/testimonials"}><MessageSquareQuote width={"20px"} /> Testimonials</Link>
                    {user?.plan === 'free' && <Link className={`flex w-full ${pathName.startsWith('/plans') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''} hover:bg-gray-200 ease-in-out duration-200 transition-all  hover:text-gray-800 p-2 gap-2 items-center`} href={"/plans"}><Crown width={"20px"} />Upgrade to Pro</Link>}
                    <Link className={`flex  w-full hover:bg-gray-200 ease-in-out duration-200 transition-all ${pathName.startsWith('/settings') ? 'bg-gray-800 text-white font-medium rounded-lg' : ''}  hover:text-gray-800 p-2 gap-2 items-center`} href={"/settings"}><SlidersHorizontal width={"20px"} /> Settings</Link>
                </ul>
                <div className='flex gap-2 items-center mt-auto self-start border-b p-2 border-white/10 w-full'>
                    <div className='flex items-center gap-2'>
                        {user?.avatar ? <Image src={user?.avatar} width={48} height={48} className='rounded-full w-12 h-12 object-cover shrink-0' alt='user-pic' /> :  <div className='w-12 h-12 flex items-center justify-center bg-gray-800 text-white rounded-full border border-gray-200'>{user?.userName?.slice(0, 2).toUpperCase()}</div>}
                        <div>
                            <h2 className='font-semibold capitalize '>{user?.userName}</h2>
                            <p className='text-gray-400 text-xs'>{user?.email}</p>
                        </div>
                        <div className='flex items-center p-4'> {user?.plan === 'free' ? <p className='rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 text-[11px] font-medium '>Free</p> : user?.plan === 'pro' && <p className='rounded-full bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-0.5 text-[11px] font-medium'>Pro</p>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar