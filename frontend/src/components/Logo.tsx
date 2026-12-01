import React from 'react'
import ProofPusetransparent from "../../public/proofpulse-logo.png"
import Image from 'next/image'

function Logo() {
  return (
    // <img src="/ProofPuse-transparent.png" alt="ProofPulse Logo" className=" max-h-30 max-w-48  w-full" />
    <Image src='/proofpulse-logo.png' alt="ProofPulse" width={200} height={200}/>
    
  )
}

export default Logo