"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 w-full bg-white/95 z-50 transition-all  shadow-md duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="group" onClick={scrollToTop}>
            <div className="group-hover:scale-105 transition-transform duration-500">
              <Logo size="default" showTagline={false} />
            </div>
          </Link>

          {/* Desktop Nav with Consolidated Dropdowns */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/"
              className={`text-xs font-bold border-2 border-slate-900 rounded-full h-10 px-6 flex items-center hover:bg-slate-900 hover:text-white transition-all tracking-wide ${pathname === "/" ? "bg-slate-900 text-white" : "text-slate-900 bg-transparent"}`}
              onClick={scrollToTop}
            >
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1.5 text-xs font-bold border-2 border-slate-900 rounded-full h-10 px-6 hover:bg-slate-900 hover:text-white outline-none transition-all tracking-wide group ${["/clat", "/ailet", "/ipmat", "/cuet", "/ipmat-cuet-christ", "/iim-bangalore"].includes(pathname) ? "bg-slate-900 text-white" : "text-slate-900 bg-transparent"}`}
              >
                Programs
                <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-300" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-72 p-4 rounded-2xl border-slate-100 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="grid gap-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">
                    Law Entrance
                  </p>
                  {[
                    { name: "CLAT Prep", href: "/clat" },
                    { name: "AILET (NLU Delhi)", href: "/ailet" },
                  ].map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`cursor-pointer py-2.5 px-4 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 transition-all font-medium ${pathname === item.href ? "bg-indigo-50 text-indigo-700 font-bold" : ""}`}
                      >
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <div className="h-px bg-slate-100 my-2 mx-4" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">
                    Management & Commerce
                  </p>
                  {[
                    { name: "IPMAT Indore/Rohtak", href: "/ipmat" },
                    { name: "CUET Commerce", href: "/cuet" },
                    {
                      name: "Integrated (CUET+Christ)",
                      href: "/ipmat-cuet-christ",
                    },
                    { name: "IIM Bangalore Program", href: "/iim-bangalore" },
                  ].map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={`cursor-pointer py-2.5 px-4 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 transition-all font-medium ${pathname === item.href ? "bg-indigo-50 text-indigo-700 font-bold" : ""}`}
                      >
                        {item.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1.5 text-xs font-bold border-2 border-slate-900 rounded-full h-10 px-6 hover:bg-slate-900 hover:text-white outline-none transition-all tracking-wide group ${["/faculty", "/results", "/gallery", "/blog", "/compare-batches", "/schedule", "/about", "/pricing"].includes(pathname) ? "bg-slate-900 text-white" : "text-slate-900 bg-transparent"}`}
              >
                Resources
                <ChevronDown className="h-4 w-4 group-data-[state=open]:rotate-180 transition-transform duration-300" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 p-3 rounded-2xl border-slate-100 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                {[
                  { name: "Our Faculty", href: "/faculty" },
                  { name: "Success Stories", href: "/results" },
                  { name: "Campus Gallery", href: "/gallery" },
                  { name: "Blogs", href: "/blog" },
                  { name: "Compare Batches", href: "/compare-batches" },
                  { name: "Class Schedule", href: "/schedule" },
                  { name: "About Us", href: "/about" },
                  { name: "Fee Structure", href: "/pricing" },
                  // { name: "Contact", href: "/contact" },
                ].map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link
                      href={item.href}
                      className={`cursor-pointer py-2.5 px-4 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 transition-all font-medium mb-1 last:mb-0 ${pathname === item.href ? "bg-indigo-50 text-indigo-700 font-bold" : ""}`}
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/contact">
              <Button
                variant="outline"
                className={`h-10 px-5 rounded-full border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-all font-bold text-xs tracking-wide ${pathname === "/contact" ? "bg-slate-900 text-white" : "text-slate-900 bg-transparent"}`}
              >
                Contact Us
              </Button>
            </Link>

            <Link href="/book-trial" className="relative group">
              <Button
                className={`relative h-10 px-7 rounded-full hover:bg-slate-900 text-white transition-all duration-300 font-bold text-xs tracking-wide shadow-lg shadow-orange-100 border-none flex items-center justify-center gap-2 ${pathname === "/book-trial" ? "bg-slate-900" : "bg-orange-600"}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>FREE TRIAL</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto py-4 space-y-4 border-t border-slate-50 pb-8 bg-white/95 backdrop-blur-xl">
            <Link
              href="/"
              className={`block font-medium px-2 py-2 transition-colors ${pathname === "/" ? "text-indigo-600 font-bold" : "text-slate-600 hover:text-indigo-600"}`}
              onClick={() => {
                setIsOpen(false);
                scrollToTop();
              }}
            >
              Home
            </Link>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 mt-2">
                Law Entrance
              </p>
              <Link
                href="/clat"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/clat" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                CLAT Prep
              </Link>
              <Link
                href="/ailet"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/ailet" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                AILET (NLU Delhi)
              </Link>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 mt-2">
                Management & Commerce
              </p>
              <Link
                href="/ipmat"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/ipmat" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                IPMAT Indore/Rohtak
              </Link>
              <Link
                href="/cuet"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/cuet" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                CUET Commerce
              </Link>
              <Link
                href="/ipmat-cuet-christ"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/ipmat-cuet-christ" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                Integrated (CUET+Christ)
              </Link>
              <Link
                href="/iim-bangalore"
                className={`block font-medium px-4 py-2 transition-colors ${pathname === "/iim-bangalore" ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                onClick={() => setIsOpen(false)}
              >
                IIM Bangalore
              </Link>
            </div>

            <div className="h-px bg-slate-100 my-2" />

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 mt-2">
                Resources
              </p>
              {[
                { name: "Our Faculty", href: "/faculty" },
                { name: "Success Stories", href: "/results" },
                { name: "Campus Gallery", href: "/gallery" },
                { name: "Blogs", href: "/blog" },
                { name: "Compare Batches", href: "/compare-batches" },
                { name: "Class Schedule", href: "/schedule" },
                { name: "About Us", href: "/about" },
                { name: "Fee Structure", href: "/pricing" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block font-medium px-4 py-2 transition-colors ${pathname === item.href ? "text-indigo-600 font-bold bg-indigo-50/50 rounded-xl mx-2" : "text-slate-600 hover:text-indigo-600"}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="h-px bg-slate-100 my-2" />

            <div className="px-2 space-y-4 pt-4">
              <Link
                href="/contact"
                className="block"
                onClick={() => setIsOpen(false)}
              >
                <Button
                  variant="outline"
                  className={`w-full border-2 border-slate-900 hover:bg-slate-900 hover:text-white font-bold rounded-full py-6 text-base ${pathname === "/contact" ? "bg-slate-900 text-white" : "text-slate-900 bg-transparent"}`}
                >
                  Contact Us
                </Button>
              </Link>

              <Link
                href="/book-trial"
                className="block"
                onClick={() => setIsOpen(false)}
              >
                <Button
                  className={`w-full hover:bg-slate-900 text-white font-bold rounded-full py-6 text-base flex items-center justify-center gap-2 shadow-lg shadow-orange-100 border-none transition-all duration-300 ${pathname === "/book-trial" ? "bg-slate-900" : "bg-orange-600"}`}
                >
                  <Sparkles className="h-5 w-5" />
                  <span>BOOK FREE TRIAL</span>
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
