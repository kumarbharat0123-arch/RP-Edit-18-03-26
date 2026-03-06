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
        <section className="container mx-auto px-6 max-w-6xl mb-16 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide uppercase">
            Your Gateway to NLU Delhi
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6 tracking-tight">
            All India Law <br /> Entrance Test (AILET)
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            AILET is a specialized entrance exam conducted exclusively for admission to NLU Delhi, known for its unique pattern and emphasis on clinical reasoning.
          </p>
        </section>

        {/* TILE LAYOUT */}
        <section className="container mx-auto px-6 max-w-6xl space-y-8">

          {/* Row 1: What is AILET? & NLU Delhi Image */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-white rounded-[2.5rem] p-10 md:p-14 border border-slate-200 shadow-sm flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6 text-center">What is AILET?</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg text-center font-light">
                <p>
                  The All India Law Entrance Test (AILET) is conducted by NLU Delhi for admission to its undergraduate and postgraduate programs.
                </p>
                <p>
                  Unlike CLAT, AILET features a significantly different pattern with a heavier emphasis on advanced logical reasoning and analytical skills, requiring a highly specialized preparation strategy.
                </p>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-[2.5rem] p-10 md:p-14 border border-slate-200 shadow-sm flex items-center justify-center group overflow-hidden">
              <img
                src="/NLUD.jpg"
                alt="NLU Delhi"
                className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Row 2: Know Your Exam & Exam Structure */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white rounded-[2.5rem] p-10 shadow-xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>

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

            <div className="flex-1 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-center relative overflow-hidden">
              <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-8 flex items-center justify-center gap-4 relative z-10 text-center">
                <Shapes className="w-8 h-8 text-indigo-500" />
                Exam Structure
              </h3>

              <div className="space-y-4 relative z-10">
                <div className="flex bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all group">
                  <div className="bg-indigo-100 rounded-xl p-3 mr-5 h-fit text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    <FileQuestion className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Passage-Based MCQs</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Integrated reading and reasoning across 3 core sections without explicit legal knowledge testing.</p>
                  </div>
                </div>

                <div className="flex bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all group">
                  <div className="bg-blue-100 rounded-xl p-3 mr-5 h-fit text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <BrainCircuit className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">High Accuracy Required</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Given the competitive nature and unique pattern, precision in logic is the deciding factor.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 relative z-10 flex flex-col items-center text-center">
                <h4 className="font-serif text-xl text-slate-800 mb-4 flex items-center justify-center gap-2">
                  <Milestone className="w-5 h-5 text-emerald-500" /> Eligibility
                </h4>
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-3 w-full">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p className="text-emerald-900 text-sm leading-relaxed">
                    Passed 10+2 with min <strong className="font-black text-emerald-700">50%</strong> (Gen/OBC) or <strong className="font-black text-emerald-700">45%</strong> (SC/ST).
                  </p>
                </div>
              </div>
            </div>
          </div>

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
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-8 space-y-8 max-w-7xl mx-auto">
              {nluDelhiImages.map((src, i) => (
                <div key={i} className="break-inside-avoid hover:scale-[1.03] transition-all duration-300 flex items-center justify-center">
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
