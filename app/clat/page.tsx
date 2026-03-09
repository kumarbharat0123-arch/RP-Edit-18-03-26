import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle2, BookOpen, Globe2, Scale, BrainCircuit, Calculator, ArrowRight, FileQuestion, Target, Clock, AlertCircle, Fingerprint, Milestone, Shapes } from "lucide-react"
import Link from "next/link"
import InstagramFeed from "@/components/instagram-feed"

const collegeImages = [
  "/NLS Bangalore.jpg",
  "/NALSAR.jpeg",
  "/NLUD.jpg",
  "/WBNUJS.jpg",
  "/NLU Orissa.jpeg",
  "/Symbiosis.jpeg",
  "/NUSRL.webp",
  "/NUSRL2.png",
  "/NUSRL3.png",
  "/NUSRL4.png",
  "/NUSRL5.webp"
];

const PhotoCard = ({ src, alt }: { src: string, alt: string }) => (
  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow flex items-center justify-center col-span-1 row-span-1 min-h-[280px] lg:min-h-0">
    <img src={src} alt={alt} className="w-full h-full object-contain mix-blend-multiply transition-transform hover:scale-105 duration-500" />
  </div>
);

export default function CLATPage() {
  const weightages = [
    { subject: "Legal Reasoning", questions: "28-32", percentage: "~25%", icon: <Scale className="w-5 h-5 text-indigo-600" /> },
    { subject: "Current Affairs", questions: "28-32", percentage: "~25%", icon: <Globe2 className="w-5 h-5 text-orange-600" /> },
    { subject: "Logical Reasoning", questions: "22-26", percentage: "~20%", icon: <BrainCircuit className="w-5 h-5 text-purple-600" /> },
    { subject: "English Language", questions: "22-26", percentage: "~20%", icon: <BookOpen className="w-5 h-5 text-blue-600" /> },
    { subject: "Quantitative", questions: "10-14", percentage: "~10%", icon: <Calculator className="w-5 h-5 text-emerald-600" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* HERO SECTION - Explicitly Retained Text */}
        <section className="container mx-auto px-6 max-w-6xl mb-16 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold tracking-wide uppercase">
            Your Gateway to the National Law Universities
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6 tracking-tight">
            Common Law <br /> Admission Test
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            CLAT is the premier entrance exam designed to test reading comprehension, critical thinking, and legal aptitude rather than mere memorization.
          </p>
        </section>

        {/* REQUESTED TILE LAYOUT */}
        <section className="container mx-auto px-6 max-w-6xl space-y-8">

          {/* Row 1: What is CLAT & Consortium Logo (Two squares side by side) */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-white rounded-3xl p-10 md:p-14 border border-slate-200 shadow-sm flex flex-col justify-center aspect-auto md:aspect-square">
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6 text-center">What is CLAT?</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg text-center">
                <p>
                  Conducted by the Consortium of NLUs, CLAT is your direct admission gateway to 23 National Law Universities offering 5-year integrated programs.
                </p>
                <p>
                  The exam focuses strictly on skill-based evaluation. Instead of testing prior knowledge, it evaluates your capacity to reason, apply logic to unfamiliar situations, and comprehend complex passages under time pressure.
                </p>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-3xl p-10 md:p-14 border border-slate-200 shadow-sm flex items-center justify-center aspect-auto md:aspect-square group">
              <img
                src="/Consortium.png"
                alt="Consortium Logo"
                className="w-full max-w-sm h-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Row 2: Know Your Exam & Exam Structure (Side by side) */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-10 shadow-xl flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>

              <h3 className="text-3xl md:text-4xl font-serif mb-8 relative z-10 flex items-center justify-center gap-4 text-center">
                <FileQuestion className="w-8 h-8 text-indigo-400" />
                Know Your Exam
              </h3>

              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-indigo-400 mb-2"><FileQuestion className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">120</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Questions</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-orange-400 mb-2"><Target className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">120</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Total Marks</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-emerald-400 mb-2"><Clock className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">2 <span className="text-lg">Hours</span></div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Duration</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-rose-400 mb-2"><AlertCircle className="w-6 h-6" /></div>
                  <div className="text-3xl font-black mb-1">-0.25</div>
                  <div className="text-sm font-medium text-slate-400 uppercase tracking-wider">Per Wrong Ans.</div>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-white rounded-3xl p-10 border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Shapes className="w-48 h-48" />
              </div>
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
                    <h4 className="font-bold text-slate-900 text-lg mb-1">MCQ Based Evaluation</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">120 MCQs based on comprehension-heavy passages evaluated for 1 Mark each.</p>
                  </div>
                </div>

                <div className="flex bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-orange-200 hover:shadow-md transition-all group">
                  <div className="bg-orange-100 rounded-xl p-3 mr-5 h-fit text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Fingerprint className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Skill & Application Focused</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Focus on reasoning, critical thinking, and logical application over rote learning.</p>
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
                    Passed 10+2 (or appearing by March 2026). Minimum <strong className="font-black text-emerald-700">45%</strong> marks (Gen/OBC) or <strong className="font-black text-emerald-700">40%</strong> (SC/ST).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Subject Weightage (Full Width with Progress Bars) */}
          <div className="bg-white rounded-3xl p-10 md:p-14 border border-slate-200 shadow-sm">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Subject Weightage</h3>
              <p className="text-slate-500 text-lg">Distribution of the 120 marks across the 5 evaluation verticals.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 max-w-4xl mx-auto">
              {[
                { name: "Legal Reasoning", percent: 25, label: "~25%", questions: "28-32 Qs", color: "bg-indigo-500" },
                { name: "Current Affairs & GK", percent: 25, label: "~25%", questions: "28-32 Qs", color: "bg-orange-500" },
                { name: "Logical Reasoning", percent: 20, label: "~20%", questions: "22-26 Qs", color: "bg-purple-500" },
                { name: "English Language", percent: 20, label: "~20%", questions: "22-26 Qs", color: "bg-blue-500" },
                { name: "Quantitative Techniques", percent: 10, label: "~10%", questions: "10-14 Qs", color: "bg-emerald-500" }
              ].map((subject, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end mb-1">
                    <span className="font-bold text-slate-800 text-lg">{subject.name}</span>
                    <div className="text-right">
                      <span className="text-sm font-medium text-slate-500 mr-2">{subject.questions}</span>
                      <span className="font-black text-slate-900">{subject.label}</span>
                    </div>
                  </div>
                  {/* Progress Bar Track */}
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    {/* Progress Bar Fill */}
                    <div
                      className={`h-full rounded-full ${subject.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${subject.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Batch Programs Section */}
          <div className="py-12 md:py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center">Our CLAT Batches</h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { title: "3 Month Crash", icon: Clock, desc: "Intensive preparation for the upcoming CLT 2027 exam, focusing on high-weightage topics and strategy." },
                { title: "1 Year Program", icon: Target, desc: "Comprehensive coverage of the entire CLAT syllabus with regular mock tests and doubt sessions for 2027 aspirants." },
                { title: "2 Year Foundation", icon: BookOpen, desc: "Designed for Class 11 students to build a strong base in reasoning and legal concepts for CLAT 2027." },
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

          {/* Row 4: Campus Galleries (Pinterest Style) */}
          <div className="py-12 md:py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center">Campus Galleries</h3>
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-8 space-y-8 max-w-7xl mx-auto">
              {collegeImages.map((src, i) => (
                <div key={i} className="break-inside-avoid hover:scale-[1.03] transition-all duration-300 flex items-center justify-center">
                  <img src={src} alt={`Campus ${i + 1}`} className="w-full h-auto object-contain mix-blend-multiply drop-shadow-sm hover:drop-shadow-xl" />
                </div>
              ))}
            </div>
          </div>

          {/* Instagram Feed Section */}
          <InstagramFeed />

          {/* Row 5: CTA Tile */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-12 md:p-16 shadow-lg flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 opacity-30 blur-3xl pointer-events-none">
              <div className="w-96 h-96 bg-yellow-300 rounded-full"></div>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 relative z-10">
              Ready to conquer the exam?
            </h2>
            <p className="text-xl text-orange-50 mb-10 relative z-10 max-w-xl mx-auto font-light">
              Connect with our experts. Get a personalized study roadmap and begin your prep with a free trial session.
            </p>
            <div className="relative z-10">
              <Link href="/book-trial">
                <Button size="lg" className="h-16 px-10 rounded-full bg-slate-900 text-white hover:bg-black transition-all shadow-xl font-semibold text-lg border-none hover:-translate-y-1">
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
