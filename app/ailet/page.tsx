import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle2, BookOpen, Clock, Target, FileQuestion, Shapes, Milestone, BrainCircuit, Globe2 } from "lucide-react"
import Link from "next/link"

const nluDelhiImages = [
  "/NLU Delhi 01.png",
  "/NLU Delhi 02.gif",
  "/NLU Delhi 03.jpeg",
  "/NLU Delhi 04.jpg",
  "/NLU Delhi 05.png",
  "/NLU Delhi 06.jpeg",
  "/NLU Delhi 07.jpg",
  "/NLU Delhi 08.jpg"
];

export default function AiletPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* HERO SECTION */}
        <section className="container mx-auto px-6 max-w-6xl mb-16 px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content Area (60%) */}
            <div className="w-full md:w-3/5 text-center md:text-left">
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide uppercase">
                Your Gateway to NLU Delhi
              </div>
              <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6 tracking-tight leading-tight">
                All India Law <br className="hidden md:block" /> Entrance Test (AILET)
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl font-light leading-relaxed">
                AILET is a specialized entrance exam conducted exclusively for admission to NLU Delhi, known for its unique pattern and emphasis on clinical reasoning.
              </p>
            </div>

            {/* Right: Premium Image Area (40%) */}
            <div className="w-full md:w-2/5 flex items-center justify-center relative overflow-visible">
              <div className="relative w-72 md:w-80 lg:w-96 aspect-square group group-hover:-translate-y-4 transition-transform duration-700 ease-out">
                {/* Floating Dynamic Color Panel behind image */}
                <div className="absolute top-0 -left-6 w-full h-full bg-gradient-to-br from-indigo-500/20 via-blue-500/20 to-indigo-600/20 rounded-[3rem] -z-10 group-hover:rotate-6 group-hover:shadow-[0_0_50px_rgba(79,70,229,0.3)] transition-all duration-700" />

                {/* Main Image Container - Absolute Square */}
                <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white relative">
                  <img
                    src="/NLU DELHI BEST.webp"
                    alt="NLU Delhi Campus"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />
                </div>

                {/* Interactive "NLU Delhi" Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-xl border border-indigo-50 transform-gpu group-hover:-translate-x-2 transition-transform duration-700">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                    <span className="text-sm font-bold text-slate-900 tracking-tight uppercase">Best in Delhi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TILE LAYOUT */}
        <section className="container mx-auto px-6 max-w-6xl space-y-8">

          {/* Row 1: What is AILET? & Know Your Exam (Side by Side Blue) */}
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-[2.5rem] p-10 md:p-14 shadow-xl flex flex-col justify-center relative overflow-hidden group/tile">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover/tile:scale-150 transition-transform duration-700"></div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 text-center relative z-10 text-indigo-100">What is AILET?</h2>
              <div className="space-y-4 text-slate-300 leading-relaxed text-lg text-center font-light relative z-10">
                <p>
                  The All India Law Entrance Test (AILET) is conducted by NLU Delhi for admission to its undergraduate and postgraduate programs.
                </p>
                <p>
                  Unlike CLAT, AILET features a significantly different pattern with a heavier emphasis on advanced logic, requiring a highly specialized preparation strategy.
                </p>
              </div>
            </div>

            <div className="flex-1 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-[2.5rem] p-10 shadow-xl flex flex-col justify-center relative overflow-hidden group/tile">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover/tile:scale-150 transition-transform duration-700"></div>

              <h3 className="text-3xl md:text-4xl font-serif mb-8 relative z-10 flex items-center justify-center gap-4 text-center">
                <FileQuestion className="w-8 h-8 text-indigo-400" />
                Know Your Exam
              </h3>

              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-indigo-400 mb-2"><FileQuestion className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">150</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Questions</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-blue-400 mb-2"><Target className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">150</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Marks</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-emerald-400 mb-2"><Clock className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">120 <span className="text-lg">Mins</span></div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Duration</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-rose-400 mb-2"><CheckCircle2 className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">-0.25</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Negative Mark</div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Exam Structure (Vibrant, Dynamic & Minimalistic) */}
          <section className="w-full relative py-12 md:py-16">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-blue-50 rounded-[3.5rem] -z-10"></div>
            <div className="text-center mb-16 px-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black uppercase tracking-widest mb-6">
                <Shapes className="w-4 h-4" /> The AILET Blueprint
              </div>
              <h3 className="text-4xl md:text-6xl font-serif text-slate-900 tracking-tight leading-tight">Exam Structure</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
              <div className="group relative p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-indigo-100/30 hover:-translate-y-4 hover:shadow-2xl hover:shadow-indigo-200/40 transition-all duration-500 ease-out flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-100 group-hover:rotate-6">
                  <FileQuestion className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Integrated Reasoning</h4>
                <p className="text-slate-500 leading-relaxed font-light">A seamless blend of reading and logic across core sections.</p>
              </div>
              <div className="group relative p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-100/30 hover:-translate-y-4 hover:shadow-2xl hover:shadow-blue-200/40 transition-all duration-500 ease-out flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-blue-100 group-hover:-rotate-6">
                  <BrainCircuit className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Clinical Analysis</h4>
                <p className="text-slate-500 leading-relaxed font-light">Focus on high-level logical precision and analytical depth.</p>
              </div>
              <div className="group relative p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-indigo-100/30 hover:-translate-y-4 hover:shadow-2xl hover:shadow-indigo-200/40 transition-all duration-500 ease-out flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-100 group-hover:rotate-6">
                  <Milestone className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Eligibility</h4>
                <p className="text-slate-500 leading-relaxed font-light">10+2 with <span className="font-black text-slate-800">50% min</span> (Gen/OBC) or <span className="font-black text-slate-800">45%</span> (SC/ST).</p>
              </div>
            </div>
          </section>

          {/* Row 3: Subject Weightage */}
          <div className="bg-white rounded-[2.5rem] p-10 md:p-14 border border-slate-200 shadow-sm">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Subject Weightage</h3>
              <p className="text-slate-500 text-lg">Distribution of the 150 marks in the BA.LL.B. (Hons.) pattern.</p>
            </div>

            <div className="grid md:grid-cols-1 gap-x-16 gap-y-10 max-w-4xl mx-auto">
              {[
                { name: "Logical Reasoning", percent: 47, label: "~47%", questions: "70 Qs", icon: <BrainCircuit className="w-5 h-5 text-indigo-600" />, color: "bg-indigo-600" },
                { name: "English Language", percent: 33, label: "~33%", questions: "50 Qs", icon: <BookOpen className="w-5 h-5 text-blue-600" />, color: "bg-blue-600" },
                { name: "General Knowledge & Current Affairs", percent: 20, label: "~20%", questions: "30 Qs", icon: <Globe2 className="w-5 h-5 text-orange-600" />, color: "bg-orange-600" },
              ].map((subject, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end mb-1">
                    <div className="flex items-center gap-3">
                      {subject.icon}
                      <span className="font-bold text-slate-800 text-lg">{subject.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-slate-500 mr-2">{subject.questions}</span>
                      <span className="font-black text-slate-900">{subject.label}</span>
                    </div>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${subject.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${subject.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 4: Our AILET Batches */}
          <div className="py-12 md:py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center">Our AILET Batches</h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { title: "3 Month Crash", icon: Clock, desc: "Intensive 90-day sprint specifically for AILET 2027, focusing on NLU Delhi's high-difficulty logical reasoning." },
                { title: "1 Year Program", icon: Target, desc: "A comprehensive program for 2027 aspirants, covering exhaustive passage-based practice and speed drills." },
                { title: "2 Year Foundation", icon: BookOpen, desc: "Building a rock-solid foundation for 2027 aspirants, starting with core logic and reading proficiency." },
              ].map((batch, idx) => (
                <div key={idx} className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300">
                    <batch.icon className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{batch.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-8 flex-grow">
                    {batch.desc}
                  </p>
                  <Link href="/book-trial" className="w-full">
                    <Button className="w-full rounded-full bg-green-600 text-white hover:bg-black h-12 font-bold transition-colors duration-300 border-none">
                      Explore Batch
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Row 5: Campus Galleries (Pinterest Style) */}
          <div className="py-12 md:py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center">Campus Galleries</h3>
            <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6 max-w-6xl mx-auto">
              {nluDelhiImages.map((src, i) => (
                <div key={i} className="break-inside-avoid hover:scale-[1.02] transition-all duration-300 flex items-center justify-center">
                  <img src={src} alt={`NLU Delhi Campus ${i + 1}`} className="w-full h-auto object-contain mix-blend-multiply drop-shadow-sm hover:drop-shadow-xl" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 6: CTA Tile */}
          <div className="bg-indigo-950 rounded-[2.5rem] p-12 md:p-16 shadow-lg flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 opacity-30 blur-3xl pointer-events-none">
              <div className="w-96 h-96 bg-indigo-500 rounded-full"></div>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 relative z-10">
              Your Journey to NLU Delhi Starts Here
            </h2>
            <p className="text-xl text-indigo-200 mb-10 relative z-10 max-w-xl mx-auto font-light">
              Don't leave your preparation to chance. Master the NLU Delhi pattern with experts who've cracked the code.
            </p>
            <div className="relative z-10">
              <Link href="/book-trial">
                <Button size="lg" className="h-16 px-10 rounded-full bg-green-600 text-white hover:bg-black transition-all shadow-xl font-bold text-lg border-none hover:-translate-y-1">
                  Book a Free Trial Session
                </Button>
              </Link>
            </div>
          </div>

        </section>
      </main>
      <Footer />
    </div>
  )
}
