'use client'
import { Moon, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'

function ThemeToggle() {
    const [darkMode,setDarkMode] = useState(false)

    useEffect(() => {
        if(document.documentElement.classList.contains('dark')){
            setDarkMode(true)
        }
    }, [])

    const ThemeToggle = () => {
        if(darkMode){
            document.documentElement.classList.remove('dark')
            setDarkMode(false)
        } else{
            document.documentElement.classList.add('dark')
            setDarkMode(true)
        }
    }

    
  return (
    <button onClick={ThemeToggle}
    className='p-2 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-colors'>
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

export default ThemeToggle