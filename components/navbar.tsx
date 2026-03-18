"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Menu, X, ChevronDown, Sparkles, Scale, Landmark, Building2,
  GraduationCap, BookOpen, Trophy, Users, Image as ImageIcon,
  PenTool, GitCompare, Calendar, Info, CreditCard
} from "lucide-react";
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
      className={`fixed top-0 w-full bg-white/95 z-50 transition-all  shadow-md duration-500 ${scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100"
        : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="group" onClick={scrollToTop}>
            <div className="group-hover:scale-105 transition-transform duration-500">
              <Logo />
            </div>
          </Link>

          {/* Desktop Nav with Consolidated Dropdowns */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/"
              className={`text-xs font-bold border-2 border-orange-600 rounded-full h-10 px-6 flex items-center hover:bg-orange-600 hover:text-white transition-all tracking-wide ${pathname === "/" ? "bg-indigo-600 text-white" : "text-indigo-600 bg-transparent"}`}
              onClick={scrollToTop}
            >
              Home
            </Link>

            <div className="relative group">
              <button
                className={`flex items-center gap-1.5 text-xs font-bold border-2 border-orange-600 rounded-full h-10 px-6 hover:bg-orange-600 hover:text-white outline-none transition-all tracking-wide ${["/clat", "/ailet", "/ipmat", "/cuet", "/ipmat-cuet-christ", "/iim-bangalore"].includes(pathname) ? "bg-indigo-600 text-white" : "text-indigo-600 bg-transparent"}`}
              >
                Programs
                <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
              </button>

              <div className="absolute top-full left-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out translate-y-2 group-hover:translate-y-0 z-50">
                <div className="w-[520px] bg-white rounded-[1.5rem] p-7 border border-slate-100 shadow-[0_20px_40px_rgba(0,0,0,0.06)]">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-2.5 px-3 mb-5 border-l-2 border-indigo-500/30">
                        <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 shadow-sm">
                          <Scale className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[11px] font-extrabold text-orange-600 uppercase tracking-widest">
                          Law Entrance
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5 pl-3 border-l-2 border-indigo-500/30 ml-[26px]">
                        {[
                          { name: "CLAT Prep", href: "/clat", icon: Scale },
                          { name: "AILET (NLU Delhi)", href: "/ailet", icon: Landmark },
                        ].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors duration-200 text-sm font-medium relative before:absolute before:-left-[15px] before:top-1/2 before:w-3 before:h-[2px] before:bg-indigo-500/30 w-full ${pathname === item.href ? "bg-slate-50 text-indigo-600 font-bold" : "text-slate-700"}`}
                          >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 px-3 mb-5 border-l-2 border-indigo-500/30">
                        <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 shadow-sm">
                          <Building2 className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[11px] font-extrabold text-orange-600 uppercase tracking-widest">
                          Management & Commerce
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5 pl-3 border-l-2 border-indigo-500/30 ml-[26px]">
                        {[
                          { name: "IPMAT Indore/Rohtak", href: "/ipmat", icon: Building2 },
                          { name: "CUET Commerce", href: "/cuet", icon: GraduationCap },
                          {
                            name: "Integrated (CUET+Christ)",
                            href: "/ipmat-cuet-christ",
                            icon: BookOpen
                          },
                          { name: "IIM Bangalore Program", href: "/iim-bangalore", icon: Trophy },
                        ].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors duration-200 text-sm font-medium relative before:absolute before:-left-[15px] before:top-1/2 before:w-3 before:h-[2px] before:bg-indigo-500/30 w-full ${pathname === item.href ? "bg-slate-50 text-indigo-600 font-bold" : "text-slate-700"}`}
                          >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button
                className={`flex items-center gap-1.5 text-xs font-bold border-2 border-orange-600 rounded-full h-10 px-6 hover:bg-orange-600 hover:text-white outline-none transition-all tracking-wide ${["/faculty", "/results", "/gallery", "/blog", "/compare-batches", "/schedule", "/about", "/pricing"].includes(pathname) ? "bg-indigo-600 text-white" : "text-indigo-600 bg-transparent"}`}
              >
                Resources
                <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
              </button>

              <div className="absolute top-full -left-1/4 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out translate-y-2 group-hover:translate-y-0 z-50">
                <div className="w-[520px] bg-white rounded-[1.5rem] p-7 border border-slate-100 shadow-[0_20px_40px_rgba(0,0,0,0.06)]">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-2.5 px-3 mb-5 border-l-2 border-indigo-500/30">
                        <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 shadow-sm">
                          <Users className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[11px] font-extrabold text-orange-600 uppercase tracking-widest">
                          Student Excellence
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5 pl-3 border-l-2 border-indigo-500/30 ml-[26px]">
                        {[
                          { name: "Our Faculty", href: "/faculty", icon: Users },
                          { name: "Success Stories", href: "/results", icon: Trophy },
                          { name: "ResultPrep Advantage", href: "/gallery", icon: ImageIcon },
                          { name: "Blogs", href: "/blog", icon: PenTool },
                        ].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors duration-200 text-sm font-medium relative before:absolute before:-left-[15px] before:top-1/2 before:w-3 before:h-[2px] before:bg-indigo-500/30 w-full ${pathname === item.href ? "bg-slate-50 text-indigo-600 font-bold" : "text-slate-700"}`}
                          >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 px-3 mb-5 border-l-2 border-indigo-500/30">
                        <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 shadow-sm">
                          <Info className="h-3.5 w-3.5" />
                        </div>
                        <p className="text-[11px] font-extrabold text-orange-600 uppercase tracking-widest">
                          Planning & About
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5 pl-3 border-l-2 border-indigo-500/30 ml-[26px]">
                        {[
                          { name: "Compare Batches", href: "/compare-batches", icon: GitCompare },
                          { name: "Class Schedule", href: "/schedule", icon: Calendar },
                          { name: "Fee Structure", href: "/pricing", icon: CreditCard },
                          { name: "About Us", href: "/about", icon: Info },
                        ].map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors duration-200 text-sm font-medium relative before:absolute before:-left-[15px] before:top-1/2 before:w-3 before:h-[2px] before:bg-indigo-500/30 w-full ${pathname === item.href ? "bg-slate-50 text-indigo-600 font-bold" : "text-slate-700"}`}
                          >
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/contact">
              <Button
                variant="outline"
                className={`h-10 px-5 rounded-full border-2 border-orange-600 hover:bg-orange-600 hover:text-white transition-all font-bold text-xs tracking-wide ${pathname === "/contact" ? "bg-indigo-600 text-white" : "text-indigo-600 bg-transparent"}`}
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

            <div className="space-y-4">
              <div className="flex items-center gap-3 px-4 mt-6">
                <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                  <Scale className="h-5 w-5" />
                </div>
                <p className="text-[12px] font-extrabold text-orange-600 uppercase tracking-widest">
                  Law Entrance
                </p>
              </div>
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

            <div className="space-y-4">
              <div className="flex items-center gap-3 px-4 mt-6">
                <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                  <Building2 className="h-5 w-5" />
                </div>
                <p className="text-[12px] font-extrabold text-orange-600 uppercase tracking-widest">
                  Management & Commerce
                </p>
              </div>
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
                { name: "ResultPrep Advantage", href: "/gallery" },
                { name: "Blogs", href: "/blog" },
                { name: "Compare Batches", href: "/compare-batches" },
                { name: "Class Schedule", href: "/schedule" },
                { name: "Fee Structure", href: "/pricing" },
                { name: "Contact", href: "/contact" },
                { name: "About Us", href: "/about" },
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
                  className={`w-full border-2 border-orange-600 hover:bg-orange-600 hover:text-white font-bold rounded-full py-6 text-base ${pathname === "/contact" ? "bg-indigo-600 text-white" : "text-indigo-600 bg-transparent"}`}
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
