import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Star, Award, TrendingUp, Users, GraduationCap, MapPin, Quote } from "lucide-react"

export default function ResultsPage() {
  const topStudents = [
    { name: "Abhishek", exam: "CLAT", rank: "AIR 44", college: "NLSIU Bangalore", text: "The structured approach at ResultPrep shaped my success. The mentors pushed me to excel every single day, keeping me focused and disciplined.", img: "/Abhishek.webp" },
    { name: "Preeti", exam: "CLAT", rank: "AIR 91", college: "NLSIU Bangalore", text: "The live mock analysis and immediate feedback were game-changers for my preparation. ResultPrep's offline environment is truly unparalleled.", img: "/Preeti.webp" },
    { name: "Nitya", exam: "AILET", rank: "AIR 9", college: "NLU Delhi", text: "Achieving this rank wouldn't have been possible without the rigorous classes and doubt-clearing sessions that cleared the hardest concepts.", img: "/Nitya.png" },
    { name: "Jagyansh", exam: "CLAT", rank: "AIR 314", college: "NLIU Bhopal", text: "ResultPrep's focused environment helped me maintain discipline and stay consistent, which eventually secured my admission in NLIU.", img: "/Jagyansh.png" },
    { name: "Manya", exam: "CLAT", rank: "AIR 450", college: "GNLU Gandhinagar", text: "The personal attention and curated material equipped me with the perfect strategy to tackle the CLAT exam with confidence.", img: "/Manya.png" },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-600 text-white text-sm font-bold mb-6">
              <Trophy className="w-4 h-4" />
              Hall of Excellence
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">Our Success Stories</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Every rank represents a dream realized. Meet the students who trusted ResultPrep and secured their place
              in India's most prestigious institutions.
            </p>
          </div>
        </section>

        {/* Featured Champions Showcase */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 pb-24 relative z-10 border-b border-indigo-100/50">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="flex flex-col gap-6">
              {topStudents.map((student, idx) => (
                <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col md:flex-row">
                    {/* Image Section - Smaller & contained */}
                    <div className="w-full md:w-64 h-64 md:h-auto shrink-0 relative flex items-center justify-center bg-slate-50 p-6 border-r border-slate-100">
                      <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-white relative group-hover:scale-105 transition-transform duration-500">
                        <img
                          src={student.img}
                          alt={student.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      {/* Floating Badge */}
                      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                        <span className="bg-orange-600/90 backdrop-blur-sm text-white text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full uppercase shadow-md">{student.exam}</span>
                        <span className="bg-slate-900/90 backdrop-blur-sm text-white text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full uppercase shadow-md">{student.rank}</span>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-10 flex flex-col justify-center relative flex-grow">
                      <Quote className="w-12 h-12 text-slate-50 absolute top-8 right-8 rotate-180 z-0 pointer-events-none" />

                      <div className="relative z-10 mb-6">
                        <h3 className="text-3xl font-serif text-slate-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">{student.name}</h3>
                        <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold tracking-wide">
                          <MapPin className="w-4 h-4" />
                          {student.college}
                        </div>
                      </div>

                      <p className="text-slate-600 leading-relaxed italic relative z-10 text-lg">
                        "{student.text}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Banner */}
        <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-900">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-600/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                By The Numbers
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 font-medium">
                Consistency in <span className="text-orange-500 italic">Excellence</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
              {[
                { icon: Users, number: "250+", label: "Total Selections", color: "text-orange-400", bg: "bg-orange-400/10", border: "group-hover:border-orange-500/30", shadow: "group-hover:shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)]" },
                { icon: Trophy, number: "45", label: "Top 500 Ranks", color: "text-indigo-400", bg: "bg-indigo-400/10", border: "group-hover:border-indigo-500/30", shadow: "group-hover:shadow-[0_0_30px_-5px_rgba(129,140,248,0.3)]" },
                { icon: GraduationCap, number: "16", label: "NLUs Covered", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "group-hover:border-emerald-500/30", shadow: "group-hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.3)]" },
                { icon: Award, number: "94%", label: "Success Rate", color: "text-blue-400", bg: "bg-blue-400/10", border: "group-hover:border-blue-500/30", shadow: "group-hover:shadow-[0_0_30px_-5px_rgba(96,165,250,0.3)]" },
              ].map((stat, i) => (
                <div key={i} className={`group relative bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center ${stat.border} ${stat.shadow}`}>
                  <div className={`w-20 h-20 rounded-[1.5rem] border border-white/5 ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ${stat.color}`}>
                    <stat.icon className="w-10 h-10" />
                  </div>
                  <div className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">{stat.number}</div>
                  <div className="text-sm text-slate-400 font-bold uppercase tracking-widest">{stat.label}</div>
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              ))}
            </div>
          </div>
        </section>


      </main>
      <Footer />
    </div >
  )
}
