"use client";

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import {
  Info,
  CheckCircle2,
  Scale,
  Zap,
  Building2,
  Milestone,
  Target,
  BookOpen,
  Clock,
  Calculator,
  Languages,
  BrainCircuit,
  ChevronRight,
  Timer,
  LayoutGrid,
  Monitor,
  AlertCircle,
  Activity,
  GraduationCap
} from "lucide-react"
import Link from "next/link"

const iimCampusImages = [
  "/IIM Indore.jpg",
  "/IIM Indore 2.avif",
  "/IIM Rohtak.webp",
  "/IIM Rohtak 2.png",
  "/IIM Ranchi.jpg",
  "/IIM Ranchi 2.jpg",
  "/IIM Amritsar 3.webp",
  "/IIM Sirmaur.jpg",
  "/IIM Indore 4.jpeg",
];

export default function IpmatPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* HERO SECTION - RETAINED */}
        <section className="container mx-auto px-6 max-w-6xl mb-16 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide uppercase">
            Management Entrance Excellence
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 tracking-tight leading-[1.1] text-center md:text-left">
              Integrated Program in <br className="hidden md:block" /> Management Aptitude Test (IPMAT)
            </h1>
            <div className="flex-shrink-0 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm transition-transform hover:scale-105 duration-500">
              <img
                src="/IIM Indore Logo.jpeg"
                alt="IIM Indore Logo"
                className="w-32 h-32 md:w-44 md:h-44 object-contain mix-blend-multiply"
              />
            </div>
          </div>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed">
            The premier gateway to the 5-year Integrated Management program at India's top IIMs. Mastering the synergy of conceptual depth and strategic speed.
          </p>
        </section>

        {/* PAGE CONTENT */}
        <section className="container mx-auto px-6 max-w-6xl space-y-12">

          {/* Section 1: Introduction to IPMAT */}
          <div className="bg-indigo-950 rounded-[2.5rem] p-10 md:p-14 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full translate-x-12 -translate-y-12 transition-transform duration-500 group-hover:scale-110" />
            <div className="max-w-4xl relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Info className="w-6 h-6 text-indigo-400" />
                Introduction to IPMAT
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-medium">
                The IPMAT (Integrated Program in Management Aptitude Test) is a highly competitive entrance exam for admission to the 5-year Integrated Program in Management (IPM). Offered by select Indian Institutes of Management (IIMs), this program allows students to apply after completing Class 12, seamlessly combining undergraduate management education with an MBA into one comprehensive course.

              </p>
              <p className="text-slate-300 text-sm leading-relaxed font-medium">
                Depending on the IIM, students either:
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Accept **IPMAT Indore scores**",
                  "Conduct their **own IPMAT exam**",
                  "Use another exam called **JIPMAT**"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 flex-shrink-0" />
                    <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>') }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grid Layout for Exams */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Section 2: IIMs Accepting IPMAT Indore Score */}
            <div className="bg-indigo-950 rounded-[2.5rem] p-10 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.08)] flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full translate-x-8 -translate-y-8" />
              <h3 className="text-2xl font-bold text-white mb-6 relative z-10">IIMs Accepting IPMAT Indore Score</h3>
              <p className="text-slate-300 text-sm mb-6 font-medium leading-relaxed relative z-10">
                The **IPMAT conducted by IIM Indore** is the most widely recognized score among Integrated Management programs.
              </p>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 mb-6 relative z-10">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Accepting Institutes</h4>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    "Indian Institute of Management Indore",
                    "Indian Institute of Management Ranchi",
                    "Indian Institute of Management Amritsar",
                    "Indian Institute of Management Sirmaur"
                  ].map((iim) => (
                    <div key={iim} className="flex items-center gap-2 text-slate-300 font-medium">
                      <Scale className="w-4 h-4 text-emerald-400" />
                      {iim}
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-400 font-medium mt-auto relative z-10">
                Shortlisted candidates based on these scores usually proceed to **personal interviews** or additional evaluation rounds.
              </p>
            </div>

            {/* Section 3: IIM Conducting Its Own IPMAT Exam */}
            <div className="bg-indigo-950 rounded-[2.5rem] p-10 border border-sky-500/30 shadow-[0_0_30px_rgba(14,165,233,0.08)] flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-bl-full translate-x-8 -translate-y-8" />
              <h3 className="text-2xl font-bold text-white mb-6 relative z-10">IIM Conducting Its Own IPMAT</h3>
              <p className="text-slate-300 text-sm mb-6 font-medium leading-relaxed relative z-10">
                **IIM Rohtak** maintains its own separate examination and selection ecosystem.
              </p>

              <ul className="space-y-4 relative z-10">
                {[
                  "The exam is conducted exclusively by **IIM Rohtak**.",
                  "The score is primarily **used only for the IIM Rohtak IPM program**.",
                  "Exam patterns and selection criteria often differ from the Indore model."
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-4 p-4 bg-slate-800/50 border border-sky-500/20 rounded-xl group-hover:bg-slate-800 transition-colors">
                    <Zap className="w-5 h-5 text-sky-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>') }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>


          {/* SYLLABUS EXPLORER SECTION */}
          <div className="pt-12">
            <h2 className="text-3xl md:text-[2.5rem] font-serif text-slate-900 mb-10 text-center italic">IPMAT Syllabus Explorer</h2>

            <IpmatSyllabusExplorer />
          </div>

          {/* CAMPUS GALLERY SECTION */}
          <div className="py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center tracking-tight italic">
              IIM Campus Galleries
            </h3>
            <div className="columns-1 sm:columns-2 md:columns-3 gap-8 space-y-8 max-w-7xl mx-auto">
              {iimCampusImages.map((src, i) => (
                <div key={i} className="break-inside-avoid hover:scale-[1.03] transition-all duration-300 flex items-center justify-center">
                  <img
                    src={src}
                    alt={`IIM Campus ${i + 1}`}
                    className="w-full h-auto object-contain mix-blend-multiply drop-shadow-sm hover:drop-shadow-xl rounded-2xl"
                  />
                </div>
              ))}
            </div>
          </div>


          {/* Row 4: Our IPMAT Batches */}
          <div className="py-12 md:py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center tracking-tight italic">Admission Support Batches</h3>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { title: "3 Month Crash", icon: Clock, target: "IPMAT 2026 aspirants", desc: "Intensive training for all three entrance types — Indore, Rohtak, and JIPMAT." },
                { title: "1 Year Program", icon: Target, target: "IPMAT 2026 aspirants", desc: "Balanced preparation focusing on conceptual depth for Indore and speed for JIPMAT/Rohtak." },
                { title: "2 Year Foundation", icon: BookOpen, target: "IPMAT 2027 aspirants", desc: "Base building starting in Class 11 to ensure a competitive edge in every management test." },
              ].map((batch, idx) => (
                <div key={idx} className={`rounded-[2.5rem] p-10 border shadow-[0_0_25px_rgba(0,0,0,0.1)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center group bg-indigo-950 ${idx === 0 ? "border-rose-500/30" :
                  idx === 1 ? "border-teal-500/30" :
                    "border-purple-500/30"
                  }`}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${idx === 0 ? "bg-rose-500/10 group-hover:bg-rose-500" :
                    idx === 1 ? "bg-teal-500/10 group-hover:bg-teal-500" :
                      "bg-purple-500/10 group-hover:bg-purple-500"
                    }`}>
                    <batch.icon className="w-8 h-8 text-white transition-colors duration-300 shadow-sm" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{batch.title}</h3>
                  <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest mb-4 ${idx === 0 ? "bg-rose-500/20 text-rose-300" :
                    idx === 1 ? "bg-teal-500/20 text-teal-300" :
                      "bg-purple-500/20 text-purple-300"
                    }`}>
                    {batch.target}
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8 flex-grow text-sm font-medium tracking-wide">
                    {batch.desc}
                  </p>
                  <Link href="/book-trial" className="w-full">
                    <Button className="w-full rounded-full bg-green-600 text-white hover:bg-black h-12 font-bold transition-all duration-300 border-none shadow-md hover:shadow-lg">
                      Explore Batch
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-indigo-950 rounded-[2.5rem] p-12 md:p-16 shadow-lg flex flex-col md:flex-row items-center gap-10 relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-800 rounded-full blur-3xl opacity-20 translate-x-20 -translate-y-20" />

            <div className="flex-1 relative z-10">
              <div className="flex items-center gap-3 text-amber-400 mb-6">
                <BrainCircuit className="w-8 h-8" />
                <span className="font-bold uppercase tracking-[0.2em] text-sm">Strategic Prep Tip</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-6">Maximize Your Admission Probability</h3>
              <p className="text-indigo-100 text-sm font-medium leading-relaxed">
                Students aiming for the IPM program are strongly advised to appear for multiple exams (Indore, Rohtak, and JIPMAT). This multi-pronged approach significantly increases your chances of securing a seat in one of the premier Integrated Programs at an IIM.
              </p>
            </div>

            <div className="flex-shrink-0 relative z-10">
              <Link href="/book-trial">
                <Button size="lg" className="h-16 px-10 rounded-full bg-green-600 text-white hover:bg-black transition-all shadow-xl font-black text-lg border-none hover:-translate-y-1">
                  Book Trial Session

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

function IpmatSyllabusExplorer() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: "IIM Indore Pattern", id: "indore-pattern", icon: Timer },
    { label: "IIM Indore Syllabus", id: "indore-syllabus", icon: BookOpen },
    { label: "IIM Rohtak Pattern", id: "rohtak-pattern", icon: LayoutGrid },
    { label: "IIM Rohtak Syllabus", id: "rohtak-syllabus", icon: BrainCircuit },
  ];

  return (
    <div className="bg-indigo-950 border border-indigo-800/40 rounded-2xl overflow-hidden max-w-5xl mx-auto shadow-2xl">


      {/* Tab Bar */}
      <div className="flex" style={{ borderBottom: "2px solid #000" }}>
        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = activeTab === idx;

          // indigo-950 = #1e1b4b (matches the tile bg)
          const ACTIVE_BG = "#1e1b4b";
          const INACTIVE_BG = "#f97316"; // orange-500
          const HOVER_BG = "#ffffff";

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "14px 6px",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.01em",
                textTransform: "none",
                borderRight: idx < tabs.length - 1 ? "1px solid #000" : "none",
                backgroundColor: isActive ? ACTIVE_BG : INACTIVE_BG,
                color: isActive ? "white" : "#000000",
                transition: "background-color 0.2s ease, color 0.2s ease",
                cursor: isActive ? "default" : "pointer",
                borderBottom: isActive ? "3px solid white" : "3px solid transparent",
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = HOVER_BG;
                  (e.currentTarget as HTMLButtonElement).style.color = "#000000";
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = INACTIVE_BG;
                  (e.currentTarget as HTMLButtonElement).style.color = "#000000";
                }
              }}
            >
              <Icon style={{ width: "13px", height: "13px", flexShrink: 0 }} />
              <span style={{ display: "inline" }}>{tab.label}</span>
            </button>
          );
        })}
      </div>






      {/* Content Panels */}
      <div className="relative overflow-hidden" style={{ minHeight: 460 }}>
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${activeTab * 100}%)` }}
        >

          {/* ── Tab 1: Indore Pattern ── */}
          <div className="w-full shrink-0 p-8 md:p-12">
            {/* Section header */}
            <div className="flex items-center gap-3 mb-8">
              <Timer className="w-4 h-4 text-slate-400" />
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em]">IPMAT Indore — Exam Structure</h4>
            </div>

            {/* Quick stat pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: Timer, label: "120 Minutes" },
                { icon: LayoutGrid, label: "90 Questions" },
                { icon: Monitor, label: "Online CBT" },
                { icon: AlertCircle, label: "−1 Negative Marking" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-4 py-2">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-semibold text-slate-200">{s.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Table */}
            <div className="rounded-xl border border-white/8 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/5 border-b border-white/8">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section</th>
                    <th className="text-center px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Questions</th>
                    <th className="text-center px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { section: "Quantitative Ability (Short Answer)", qs: "15", time: "40 min" },
                    { section: "Quantitative Ability (MCQ)", qs: "30", time: "40 min" },
                    { section: "Verbal Ability", qs: "45", time: "40 min" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/4 transition-colors">
                      <td className="px-5 py-4 text-white font-medium">{row.section}</td>
                      <td className="px-5 py-4 text-center text-slate-200 font-semibold">{row.qs}</td>
                      <td className="px-5 py-4 text-center text-slate-200 font-semibold">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Tab 2: Indore Syllabus ── */}
          <div className="w-full shrink-0 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em]">IPMAT Indore — Syllabus Breakdown</h4>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  icon: Calculator,
                  label: "Quantitative Ability",
                  topics: ["Arithmetic & Number System", "Higher Algebra", "Geometry & Mensuration", "Data Interpretation", "Modern Mathematics"],
                },
                {
                  icon: Languages,
                  label: "Verbal Ability",
                  topics: ["Reading Comprehension", "Vocabulary & Usage", "Grammar & Syntax", "Para-jumbles", "Sentence Completion"],
                },
              ].map((col, i) => {
                const Icon = col.icon;
                return (
                  <div key={i} className="border border-white/8 rounded-xl p-6 bg-white/2 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-slate-300" />
                      </div>
                      <h5 className="text-sm font-bold text-white">{col.label}</h5>
                    </div>
                    <ul className="space-y-2.5">
                      {col.topics.map(t => (
                        <li key={t} className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Tab 3: Rohtak Pattern ── */}
          <div className="w-full shrink-0 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <LayoutGrid className="w-4 h-4 text-slate-400" />
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em]">IPMAT Rohtak — Exam Structure</h4>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: Timer, label: "120 Minutes" },
                { icon: LayoutGrid, label: "120 Questions" },
                { icon: Monitor, label: "Fixed Sections" },
                { icon: AlertCircle, label: "+4 / −1 Marking" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-4 py-2">
                    <Icon className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-semibold text-slate-200">{s.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-white/8 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/5 border-b border-white/8">
                    <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section</th>
                    <th className="text-center px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Questions</th>
                    <th className="text-center px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weightage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { section: "Quantitative Ability", qs: "40", weight: "33.3%" },
                    { section: "Logical Reasoning", qs: "40", weight: "33.3%" },
                    { section: "Verbal Ability", qs: "40", weight: "33.3%" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/4 transition-colors">
                      <td className="px-5 py-4 text-white font-medium">{row.section}</td>
                      <td className="px-5 py-4 text-center text-slate-200 font-semibold">{row.qs}</td>
                      <td className="px-5 py-4 text-center text-slate-200 font-semibold">{row.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Tab 4: Rohtak Syllabus ── */}
          <div className="w-full shrink-0 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <BrainCircuit className="w-4 h-4 text-slate-400" />
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em]">IPMAT Rohtak — Syllabus Breakdown</h4>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  icon: Calculator,
                  label: "Quantitative",
                  topics: ["Arithmetic", "Algebra", "Geometry", "Number System", "Caselets"],
                },
                {
                  icon: Languages,
                  label: "Verbal",
                  topics: ["RC Passages", "Vocabulary", "Grammar", "Editing", "Cloze Test"],
                },
                {
                  icon: BrainCircuit,
                  label: "Reasoning",
                  topics: ["Coding-Decoding", "Blood Relations", "Syllogisms", "Arrangements", "Analogy"],
                },
              ].map((col, i) => {
                const Icon = col.icon;
                return (
                  <div key={i} className="border border-white/8 rounded-xl p-5 bg-white/2 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-slate-300" />
                      </div>
                      <h5 className="text-sm font-bold text-white">{col.label}</h5>
                    </div>
                    <ul className="space-y-2">
                      {col.topics.map(t => (
                        <li key={t} className="flex items-center gap-2 text-sm text-slate-300">
                          <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
