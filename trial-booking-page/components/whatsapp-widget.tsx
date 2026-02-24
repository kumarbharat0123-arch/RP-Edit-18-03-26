"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X, Phone, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const whatsappNumber = "918970007497"
  const phoneNumber = "+918970007497"
  const defaultMessage = "Hi! I'm interested in learning more about ResultPrep courses."

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`
    window.open(url, "_blank")
  }

  const handleCallClick = () => {
    window.open(`tel:${phoneNumber}`, "_self")
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 translate-y-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="w-14 h-14 rounded-2xl bg-slate-900 shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-black group text-white border border-white/10"
          >
            <ChevronUp className="w-7 h-7 group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
          </button>

          {/* Call Now Button */}
          <button
            onClick={handleCallClick}
            className="w-14 h-14 rounded-2xl bg-[#0087FF] shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group relative"
          >
            <Phone className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
            <span className="absolute right-16 bg-[#0087FF] text-white text-[10px] font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
              CALL NOW
            </span>
          </button>

          {/* WhatsApp Support Card */}
          {isOpen && (
            <div className="bg-white rounded-3xl shadow-2xl p-6 w-80 mb-2 border border-slate-100 animate-in slide-in-from-bottom-4 zoom-in-95 duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">ResultPrep Support</h3>
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                      Online
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                <p className="text-sm text-slate-700 mb-2 font-medium">Have questions about admissions?</p>
                <p className="text-xs text-slate-500">
                  Chat with us for instant support. We typically reply within minutes!
                </p>
              </div>
              <Button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white rounded-xl h-12 font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-100"
              >
                <MessageCircle className="w-5 h-5" />
                Start WhatsApp Chat
              </Button>
            </div>
          )}

          {/* Main WhatsApp Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-14 h-14 rounded-2xl bg-green-500 hover:bg-green-600 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group relative"
          >
            {isOpen ? <X className="w-7 h-7 text-white" /> : <MessageCircle className="w-7 h-7 text-white animate-pulse" />}
            {!isOpen && (
              <>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></span>
                <span className="absolute right-16 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                  MESSAGE
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </>
  )
}

