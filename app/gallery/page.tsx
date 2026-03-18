import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  Users, BookOpen, ClipboardList, BarChart2, MessageCircle,
  Target, CheckCircle, TrendingUp, Lightbulb, Award,
  ArrowRight, MapPin, Phone
} from "lucide-react"
import Link from "next/link"

const galleryImages = [
  { src: "/RP1.jpg", alt: "ResultPrep Classroom Session" },
  { src: "/RP5.jpg", alt: "ResultPrep Study Environment" },
  { src: "/RP7.jpg", alt: "ResultPrep Students" },
  { src: "/RP9.jpg", alt: "ResultPrep Campus" },
  { src: "/ResultPrep Class.webp", alt: "ResultPrep Classroom" },
  { src: "/Resultprep Front.jpeg", alt: "ResultPrep Front Entrance", className: "aspect-square object-top" },
]

const facilities = [
  { icon: Users, title: "Small Batch Classrooms", desc: "Limited students per batch for maximum attention and effective faculty interaction.", gradient: "from-indigo-500 to-violet-600", glow: "group-hover:shadow-indigo-200/60", badge: "Max 20 students" },
  { icon: Target, title: "Personal Mentorship", desc: "Regular guidance sessions that track progress and systematically improve weak areas.", gradient: "from-blue-500 to-cyan-600", glow: "group-hover:shadow-blue-200/60", badge: "1-on-1 Sessions" },
  { icon: ClipboardList, title: "Structured Preparation", desc: "A well-planned system of lectures, practice sessions, and assessments per exam.", gradient: "from-violet-500 to-purple-700", glow: "group-hover:shadow-violet-200/60", badge: "Exam-Aligned" },
  { icon: BarChart2, title: "Mock Tests & Reviews", desc: "Simulated full-length exams with detailed performance breakdowns after every test.", gradient: "from-sky-500 to-blue-700", glow: "group-hover:shadow-sky-200/60", badge: "Detailed Feedback" },
  { icon: MessageCircle, title: "Doubt Solving Sessions", desc: "Dedicated doubt-clearing time to strengthen conceptual understanding daily.", gradient: "from-rose-500 to-pink-600", glow: "group-hover:shadow-rose-200/60", badge: "Daily" },
  { icon: BookOpen, title: "Curated Study Material", desc: "Carefully designed notes and practice sets aligned with the latest exam patterns.", gradient: "from-amber-500 to-orange-600", glow: "group-hover:shadow-amber-200/60", badge: "Updated Yearly" },
]

const steps = [
  { number: "01", icon: Lightbulb, title: "Concept Building", desc: "Strong focus on fundamentals and conceptual clarity to build a solid academic foundation.", color: "from-indigo-500 to-indigo-700", glow: "shadow-indigo-200" },
  { number: "02", icon: BookOpen, title: "Practice & Application", desc: "Extensive practice questions and topic-wise exercises to reinforce understanding.", color: "from-blue-500 to-blue-700", glow: "shadow-blue-200" },
  { number: "03", icon: ClipboardList, title: "Mock Exams", desc: "Regular simulated exams that mirror actual entrance tests in difficulty and format.", color: "from-violet-500 to-violet-700", glow: "shadow-violet-200" },
  { number: "04", icon: BarChart2, title: "Performance Analysis", desc: "Detailed review sessions to identify strengths, patterns, and key areas of improvement.", color: "from-sky-500 to-sky-700", glow: "shadow-sky-200" },
]

const journeyPhases = [
  { phase: "Foundation Phase", label: "Weeks 1–4", desc: "Building conceptual understanding across all exam subjects.", icon: Lightbulb, color: "bg-indigo-500" },
  { phase: "Practice Phase", label: "Weeks 5–10", desc: "Strengthening accuracy and speed through rigorous exercises.", icon: Target, color: "bg-blue-500" },
  { phase: "Test Phase", label: "Weeks 11–16", desc: "Attempting full mocks and analysing performance in detail.", icon: ClipboardList, color: "bg-violet-500" },
  { phase: "Exam Readiness", label: "Final Weeks", desc: "Developing strategy, confidence, and exam-day composure.", icon: Award, color: "bg-sky-500" },
]

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar />
      <main className="flex-grow">

        {/* SECTION 1: HERO */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900">
          {/* Decorative glow orbs */}
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -ml-36 -mb-36 pointer-events-none" />

          <div className="relative z-10 container mx-auto px-6 max-w-6xl pt-28 pb-12">
            <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">

              {/* Left: Text */}
              <div className="w-full md:w-3/5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-sm">
                  <MapPin className="w-3 h-3" /> ResultPrep — Offline Classrooms
                </div>
                <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight tracking-tight">
                  <span className="text-indigo-200">ResultPrep</span> Advantage
                </h1>
                <p className="text-xl text-indigo-100 mb-4 font-medium leading-relaxed">
                  A glimpse into the academic environment where students prepare for CLAT, IPMAT, and CUET.
                </p>
                <p className="text-indigo-200 text-lg font-light leading-relaxed max-w-xl">
                  ResultPrep is built around focused offline classroom learning. Students benefit from small batches, individual attention, and a structured system that ensures steady academic progress.
                </p>
              </div>

              {/* Right: Premium Image — AILET style, rectangular */}
              <div className="w-full md:w-2/5 flex items-center justify-center relative overflow-visible">
                <div className="relative group" style={{ width: "300px" }}>
                  {/* Gradient shadow panel behind */}
                  <div className="absolute top-0 -left-6 w-full h-full bg-gradient-to-br from-indigo-500/30 via-blue-500/20 to-violet-600/20 rounded-[3rem] -z-10 group-hover:rotate-6 group-hover:shadow-[0_0_60px_rgba(99,102,241,0.35)] transition-all duration-700" />

                  {/* Image container — rectangular portrait */}
                  <div className="w-full rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white/10 relative" style={{ aspectRatio: "3/4" }}>
                    <img
                      src="/Girl Student.png"
                      alt="ResultPrep Student"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: FACILITIES */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black uppercase tracking-widest mb-6">
                <CheckCircle className="w-4 h-4" /> What We Offer
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
                Facilities &amp; Learning Support
              </h2>
              <p className="text-slate-500 text-lg font-light max-w-xl mx-auto">
                Every aspect of ResultPrep is designed to give students the best possible preparation experience.
              </p>
            </div>

            {/* Facility Cards — vibrant gradient card grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilities.map((f, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden bg-white rounded-[2rem] p-8 border border-slate-100 shadow-lg hover:shadow-2xl ${f.glow} hover:-translate-y-3 transition-all duration-500 flex flex-col`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${f.gradient} rounded-t-[2rem] group-hover:h-full opacity-100 group-hover:opacity-[0.08] transition-all duration-500`} />
                  <div className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <f.icon className="w-8 h-8" />
                  </div>
                  <span className={`relative z-10 self-start text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-gradient-to-r ${f.gradient} text-white mb-4 opacity-80`}>
                    {f.badge}
                  </span>
                  <h3 className="relative z-10 text-lg font-bold text-slate-900 mb-3 tracking-tight">{f.title}</h3>
                  <p className="relative z-10 text-slate-500 leading-relaxed font-light text-sm flex-grow">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: LEARNING ENVIRONMENT + GALLERY GRID */}
        <section className="py-12 md:py-16 bg-slate-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black uppercase tracking-widest mb-6">
                <Users className="w-4 h-4" /> Our Classrooms
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
                A Focused Academic Environment
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed font-light max-w-2xl mx-auto">
                ResultPrep provides a distraction-free classroom setting where students receive personal attention and continuous guidance. Every session is designed to build depth, not just coverage.
              </p>
            </div>

            {/* Gallery Grid — 3 columns Pinterest-style, no captions */}
            <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className={`group relative overflow-hidden rounded-[1.5rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-500 break-inside-avoid ${img.className || ""}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full group-hover:scale-105 transition-transform duration-700 ${img.className ? img.className : "h-auto"} object-cover`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: THE APPROACH */}
        <section className="pt-4 md:pt-8 pb-12 md:pb-16 bg-gradient-to-br from-indigo-50/40 via-white to-blue-50/30">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black uppercase tracking-widest mb-6">
                <TrendingUp className="w-4 h-4" /> Our Method
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
                How Students Prepare at ResultPrep
              </h2>
              <p className="text-slate-500 text-lg font-light max-w-xl mx-auto">
                A four-stage model that moves students from foundational clarity to exam-day confidence.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((s, i) => (
                <div key={i} className="group flex flex-col items-center text-center">
                  <div className={`relative w-24 h-24 rounded-3xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-6 shadow-2xl ${s.glow} group-hover:-translate-y-3 group-hover:rotate-3 transition-all duration-500`}>
                    <s.icon className="w-10 h-10" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-xs font-black text-slate-900 shadow-lg border border-slate-100">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-light text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: STUDENT JOURNEY TIMELINE */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -ml-48 -mb-48" />
          <div className="relative z-10 container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-black uppercase tracking-widest mb-6 backdrop-blur-sm">
                <TrendingUp className="w-4 h-4" /> Student Progress
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 tracking-tight">
                The Preparation Journey
              </h2>
              <p className="text-indigo-200 text-lg font-light max-w-xl mx-auto">
                From the first class to the exam hall — here is how a ResultPrep student's journey unfolds.
              </p>
            </div>
            <div className="relative">
              <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500/0 via-indigo-400/40 to-indigo-500/0 mx-24" />
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {journeyPhases.map((p, i) => (
                  <div key={i} className="flex flex-col items-center text-center group">
                    <div className={`relative w-16 h-16 rounded-2xl ${p.color} flex items-center justify-center text-white mb-6 shadow-2xl group-hover:-translate-y-2 transition-all duration-500 z-10`}>
                      <p.icon className="w-8 h-8" />
                      {i < journeyPhases.length - 1 && (
                        <ArrowRight className="hidden lg:block absolute -right-10 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400/50 z-20" />
                      )}
                    </div>
                    <span className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-2">{p.label}</span>
                    <h3 className="text-lg font-bold text-white mb-2">{p.phase}</h3>
                    <p className="text-indigo-200 text-sm leading-relaxed font-light">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6+7: COMMUNITY + CTA — Side by Side */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

              {/* Left: More Than Just Coaching */}
              <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-black uppercase tracking-widest mb-8">
                    <Users className="w-4 h-4" /> Our Community
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8 tracking-tight leading-tight">
                    More Than Just <br className="hidden md:block" /> Coaching
                  </h2>
                  <div className="space-y-5 text-slate-500 text-lg leading-relaxed font-light">
                    <p>
                      ResultPrep focuses on mentorship, discipline, and academic growth — creating an environment where students stay motivated and consistent in their preparation, even during the most challenging months.
                    </p>
                    <p>
                      Our faculty members are not just teachers — they are mentors who understand what it takes to succeed in highly competitive exams like CLAT, IPMAT, and CUET.
                    </p>
                  </div>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-6 pt-10 border-t border-slate-100">
                  {[
                    { label: "Students Mentored", value: "500+" },
                    { label: "Avg Batch Size", value: "< 20" },
                    { label: "Exams Covered", value: "4+" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-3xl font-black text-indigo-600 mb-1">{stat.value}</div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: CTA */}
              <div className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 rounded-[3rem] p-12 relative overflow-hidden shadow-2xl shadow-indigo-200/30 flex flex-col justify-center">
                <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl -mr-36 -mt-36 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl -ml-36 -mb-36 pointer-events-none" />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-black uppercase tracking-widest mb-8 backdrop-blur-sm">
                    <MapPin className="w-3 h-3" /> Visit Us
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 tracking-tight leading-tight">
                    Experience the<br className="hidden md:block" /> ResultPrep Classroom
                  </h2>
                  <p className="text-lg text-indigo-200 mb-10 font-light leading-relaxed">
                    Visit our centre and see a focused learning environment designed to help students succeed in CLAT, IPMAT, and CUET.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 relative z-20">
                    <Link href="/book-trial">
                      <button className="h-13 px-8 py-3.5 rounded-full bg-white text-indigo-900 hover:bg-indigo-50 transition-all shadow-xl font-bold text-sm hover:-translate-y-1 inline-flex items-center gap-2 w-full sm:w-auto justify-center">
                        Book a Free Trial Class
                      </button>
                    </Link>
                    <Link href="/contact">
                      <button className="h-13 px-8 py-3.5 rounded-full bg-white/10 border border-white/30 text-white hover:bg-white/20 transition-all font-semibold text-sm hover:-translate-y-1 inline-flex items-center gap-2 w-full sm:w-auto justify-center">
                        <Phone className="w-4 h-4" /> Contact Us
                      </button>
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
