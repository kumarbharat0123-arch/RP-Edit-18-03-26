"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Home, ArrowRight, Sparkles } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ThankYouPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow flex items-center justify-center pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-orange-100 rounded-full blur-xl animate-ping opacity-30"></div>
            <div className="w-24 h-24 bg-gradient-to-br from-orange-600 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl relative z-10">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight">
              Thank You for <br />
              <span className="text-orange-600">Reaching Out!</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg mx-auto">
              Your message has been received. Our expert mentors are already on it and will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto pt-6">
            <Link href="/">
              <Button
                variant="outline"
                className="w-full h-14 rounded-full border-2 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold group"
              >
                <Home className="w-5 h-5 mr-2 group-hover:-translate-y-0.5 transition-transform" />
                Back to Home
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                className="w-full h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xl shadow-indigo-100 group"
              >
                Explore Campus
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="pt-12 flex items-center justify-center gap-6 text-slate-400">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-400" />
              <span className="text-sm font-medium uppercase tracking-widest">ResultPrep Heritage</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
