import  Link  from 'next/link'
import React from 'react'

function Hero() {
  return (
    <section className="max-w-4xl  flex items-center text-center w-full p-8 mx-auto " style={{maxHeight:"90vh", height:"90vh"}}>\
        <div className="flex flex-col items-center gap-4 justify-center w-full ">
          <div className="flex flex-col gap-4 justify-self-center items-center">
            <h1 className="text-7xl  text-center font-bold">Social Proof without the heavy lifting.</h1>
            <h3 className="text-xl text-slate-600">Create a project, share a link and embed a clean Wall of Love on your site and your accounts in 2 minutes. </h3>
          </div>
          <div className="flex  items-center justify-center gap-2">
          <Link href={'/signup'} className="bg-black duration-200 landingpageLi hover:bg-slate-900 rounded-xl text-gray-200 px-6 py-2 ">Start Free</Link>
          <Link href={'/signup'} className="border landingpageLi hover:bg-black hover:text-white duration-200 rounded-xl  px-6 py-2 ">Watch 1 min demo</Link>
          </div>
          <p className="text-gray-500">No credit card required.Free forever plan</p>
        </div>
      </section>
  )
}

export default Hero