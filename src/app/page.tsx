'use client'

import Hero from '@/components/Hero'
import LanguagesSection from '@/components/LanguagesSection'
import FrameworksSection from '@/components/FrameworksSection'
import AboutSection from '@/components/AboutSection'
import FinalCTA from '@/components/FinalCTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 relative overflow-hidden">
      <div className="fixed inset-0 grid-background pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] -z-10 opacity-50" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[400px] bg-violet-500/10 rounded-full blur-[150px] -z-10 opacity-50" />
      
      <Hero />
      <LanguagesSection />
      <FrameworksSection />
      <AboutSection />
      <FinalCTA />
    </main>
  )
}
