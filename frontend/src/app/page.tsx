

import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LogoDark from "@/components/LogoDark";
import PricingSection from "@/components/PricingSection";
import ProofPulseWorkflow from "@/components/ProofPulseWorkflow";
import WorkflowSection from "@/components/WorkFlowSection";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <div className=" w-full min-h-screen bg-gray-100">
      <nav className="flex justify-between bg-white px-4 text-slate-800 items-center border-b border-gray-300">
        <div className=""><LogoDark /></div>
        <ul className="flex items-center gap-4 ">
          <li className="landingpageLi hover:text-gray-600"><Link href={'#workflow'}>How it works</Link></li>
          <li className="landingpageLi hover:text-gray-600"><Link href={'#pricing'}>Pricing</Link></li>
        </ul>
        <ul className="flex items-center gap-4">
          <li className="landingpageLi hover:text-gray-600"><Link href={'/login'}>Already have an account?</Link></li>
          <li className="bg-black landingpageLi hover:bg-slate-900 rounded-xl text-gray-200 px-6 py-2 "><Link href={'/signup'}>Start Free</Link></li>
        </ul>
        
      </nav>

      
      <section className="w-full  mx-auto p-8">
        <Hero />
        <ProofPulseWorkflow />
        <PricingSection />
      </section>
      <Footer />

   </div>
  );
}
