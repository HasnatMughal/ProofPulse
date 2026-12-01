import React from 'react'


type data ={
    title:string,
    count:number
}

function DashboardSmallCard({title, count}:data) {
  return (
    <div className='flex flex-col h-24  items-start border border-gray-100 shadow-sm rounded-2xl p-4'>
        <h3 className='text-lg'>{title}</h3>
        <h1 className='text-3xl font-bold'>{count}</h1>
    </div>
  )
}

export default DashboardSmallCard