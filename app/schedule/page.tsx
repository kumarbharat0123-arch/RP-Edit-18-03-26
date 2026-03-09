import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Calendar, BookOpen, Users, Video, FileText, BarChart3, MessageSquare, BrainCircuit, SearchCheck } from "lucide-react"

export default function SchedulePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow">
        {/* Classic Hero Section with Classroom Image */}
        <section className="relative overflow-hidden bg-slate-900 pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Background image with overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/Classroom.png"
              alt="ResultPrep Classroom"
              className="w-full h-full object-cover object-center opacity-30 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900 to-slate-900"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
            <div className="w-full md:w-3/5 flex flex-col items-center md:items-start">
              <div className="inline-block bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase mb-6 backdrop-blur-sm">
                Academic Timetable
              </div>
              <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
                Class <span className="text-orange-400 italic">Schedule</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
                Our meticulously structured timetable ensures every minute is optimized for your success, from core concepts to intensive mock analysis.
              </p>
            </div>

            <div className="w-full md:w-2/5 animate-in fade-in slide-in-from-right-8 duration-1000 flex items-center justify-center md:justify-end">
              <div className="relative w-72 md:w-80 lg:w-96 aspect-square group group-hover:-translate-x-4 transition-transform duration-700 ease-out py-8 md:py-0">
                {/* Floating Dynamic Color Panel behind image */}
                <div className="absolute top-0 -left-6 w-full h-full bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-fuchsia-500/20 rounded-[3rem] -z-10 group-hover:rotate-6 group-hover:shadow-[0_0_50px_rgba(99,102,241,0.3)] transition-all duration-700" />

                {/* Main Image Container - Absolute Square */}
                <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-slate-900 relative">
                  <img
                    src="/Classroom 2.jpg"
                    alt="ResultPrep Classroom Study Session"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CLAT Schedule Section - Classic Rows and Columns Table */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-serif text-slate-900 mb-2">CLAT Long-Term Batch</h2>
                <p className="text-slate-600 font-light text-sm italic">Complete weekly breakdown of sessions</p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-xl">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-6 font-serif text-lg border-b border-slate-800 w-40">Day</th>
                      <th className="p-6 font-serif text-lg border-b border-slate-800">Time Slot 1</th>
                      <th className="p-6 font-serif text-lg border-b border-slate-800">Time Slot 2</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {[
                      { day: "Monday", s1: { time: "4:00 - 5:30 PM", sub: "Legal Reasoning", color: "bg-emerald-50 text-emerald-700 border-emerald-200" }, s2: { time: "5:30 - 7:00 PM", sub: "Logical Reasoning", color: "bg-amber-50 text-amber-700 border-amber-200" } },
                      { day: "Tuesday", s1: { time: "4:00 - 5:30 PM", sub: "English Language", color: "bg-sky-50 text-sky-700 border-sky-200" }, s2: { time: "5:30 - 7:00 PM", sub: "Current Affairs", color: "bg-rose-50 text-rose-700 border-rose-200" } },
                      { day: "Wednesday", s1: { time: "4:00 - 5:30 PM", sub: "Quantitative Techniques", color: "bg-indigo-50 text-indigo-700 border-indigo-200" }, s2: { time: "5:30 - 7:00 PM", sub: "Legal Reasoning", color: "bg-emerald-50 text-emerald-700 border-emerald-200" } },
                      { day: "Thursday", s1: { time: "4:00 - 5:30 PM", sub: "Logical Reasoning", color: "bg-amber-50 text-amber-700 border-amber-200" }, s2: { time: "5:30 - 7:00 PM", sub: "Mock Test Analysis", color: "bg-slate-50 text-slate-700 border-slate-200" } },
                      { day: "Friday", s1: { time: "4:00 - 5:30 PM", sub: "English Comprehension", color: "bg-sky-50 text-sky-700 border-sky-200" }, s2: { time: "5:30 - 7:00 PM", sub: "Weekly News Digest", color: "bg-rose-50 text-rose-700 border-rose-200" } },
                      { day: "Saturday", s1: { time: "10:00 AM - 1:00 PM", sub: "Full-Length Mock", color: "bg-orange-50 text-orange-700 border-orange-200" }, s2: { time: "2:00 - 4:00 PM", sub: "Doubt Clearing", color: "bg-emerald-50 text-emerald-700 border-emerald-200" } },
                    ].map((row, i) => (
                      <tr key={i} className="group hover:bg-slate-50 transition-colors">
                        <td className="p-6 bg-slate-50/50 font-medium text-lg border-r border-slate-100 group-hover:text-orange-600 transition-colors">{row.day}</td>
                        <td className="p-5">
                          <div className={`p-4 rounded-2xl border ${row.s1.color} shadow-sm group-hover:scale-[1.02] transition-transform font-sans`}>
                            <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-2 flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {row.s1.time}
                            </div>
                            <div className="text-lg font-bold">{row.s1.sub}</div>
                          </div>
                        </td>
                        <td className="p-5">
                          <div className={`p-4 rounded-2xl border ${row.s2.color} shadow-sm group-hover:scale-[1.02] transition-transform font-sans`}>
                            <div className="text-[10px] uppercase font-bold tracking-widest opacity-60 mb-2 flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {row.s2.time}
                            </div>
                            <div className="text-lg font-bold">{row.s2.sub}</div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* IPMAT Schedule - Table Design */}
        <section className="py-20 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-serif text-slate-900 mb-2">IPMAT Batch Timetable</h2>
                <p className="text-slate-600 font-light text-sm italic">Strategic scheduling designed for board exams & IIM preparation</p>
              </div>

              <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-xl bg-white">
                <table className="w-full text-left border-collapse min-w-[800px] table-fixed">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-6 font-serif text-lg border-b border-r border-slate-800 w-1/3 text-center">Days</th>
                      <th className="p-6 font-serif text-lg border-b border-r border-slate-800 w-1/3 text-center">Subject Focus</th>
                      <th className="p-6 font-serif text-lg border-b border-slate-800 w-1/3 text-center">Coverage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
                    {[
                      { day: "Mon & Wed", sub: "Quantitative Aptitude", topics: "Higher Algebra & Geometry Mastery", color: "bg-amber-50 text-amber-700 border-amber-200", icon: BarChart3 },
                      { day: "Tue & Thu", sub: "Verbal Ability", topics: "Critical Reasoning & Advance English", color: "bg-sky-50 text-sky-700 border-sky-200", icon: MessageSquare },
                      { day: "Friday", sub: "Logical Reasoning", topics: "Complex Puzzles & Interpretation", color: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: BrainCircuit },
                      { day: "Saturday", sub: "Strategic Evaluation", topics: "Mock Strategy & Paper Review", color: "bg-rose-50 text-rose-700 border-rose-200", icon: SearchCheck },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors font-sans">
                        <td className="p-6 font-medium text-lg text-center text-slate-900 border-r border-slate-100 bg-slate-50/30">{row.day}</td>
                        <td className="p-4 border-r border-slate-100">
                          <div className={`p-4 rounded-2xl border ${row.color} shadow-sm text-center flex flex-col items-center gap-2 group-hover:scale-[1.02] transition-transform`}>
                            <row.icon className="w-5 h-5 opacity-40" />
                            <div className="text-xl font-bold">{row.sub}</div>
                          </div>
                        </td>
                        <td className="p-6 text-center bg-slate-50/10">
                          <div className="px-5 py-3 rounded-xl bg-white border border-slate-200 italic text-slate-600 font-medium text-sm shadow-sm">
                            {row.topics}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Advantage Section - Simplified Cards */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
              {[
                { icon: Video, title: "Class Recordings", desc: "Never miss a concept with access to HD recordings for revision anytime.", color: "text-orange-600 bg-orange-50 border-orange-100" },
                { icon: Users, title: "1-on-1 Mentoring", desc: "Personalized mock strategy sessions to bridge performance gaps.", color: "text-indigo-600 bg-indigo-50 border-indigo-100" },
                { icon: FileText, title: "Daily Practice", desc: "Targeted assignments for every session ensuring domain mastery.", color: "text-slate-700 bg-slate-50 border-slate-200" },
              ].map((f, i) => (
                <div key={i} className="group text-center p-8 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl hover:border-orange-100 transition-all duration-300">
                  <div className={`w-16 h-16 rounded-3xl mx-auto mb-6 flex items-center justify-center border ${f.color} transform group-hover:scale-110 transition-transform`}>
                    <f.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif text-slate-900 mb-4 font-bold">{f.title}</h3>
                  <p className="text-slate-500 font-light text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Classic CTA Note - Streamlined */}
        <section className="pb-20 pt-0">
          <div className="container mx-auto px-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 flex flex-col items-center">
                <p className="text-orange-400 font-bold uppercase tracking-[0.2em] mb-6 text-[10px] italic">Important Timetable Note</p>
                <p className="text-xl md:text-2xl font-serif font-light text-slate-200 max-w-3xl mx-auto leading-relaxed italic mb-10">
                  "Our schedule is a living blueprint for excellence. Timings are thoughtfully customized to balance batch needs with maximum academic results."
                </p>
                <Link href="/contact" className="group relative px-10 py-4 bg-orange-600 hover:bg-black text-white rounded-full font-bold text-base transition-all hover:scale-105 shadow-xl shadow-orange-600/20 overflow-hidden">
                  <span className="relative z-10">Get Custom Schedule</span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
