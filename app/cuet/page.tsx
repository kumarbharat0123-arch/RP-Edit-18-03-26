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
  GraduationCap,
  Globe,
  Map,
  BookMarked,
  Network
} from "lucide-react"
import Link from "next/link"
import InstagramFeed from "@/components/instagram-feed"

const cuetUniversitiesLogos = [
  "/Delhi University.jpeg",
  "/BHU Logo.jpg",
  "/JNU Logo.jpeg",
  "/Jamia Logo.png",
  "/AMU Logo.jpeg",
  "/University_of_Hyderabad_Logo.png",
  "/Central University of Rajasthan Logo.jpg"
];

const cuetCampusImages = [
  "/CUET 1.jpg",
  "/CUET 2.jpg",
  "/CUET 3.jpg",
  "/CUET 4.jpg",
  "/CUET 5.jpg",
  "/CUET 6.JPG",
  "/CUET 7.jpg",
  "/CUET 8.avif",
  "/CUET 9.jpg",
  "/CUET 10.jpg",
  "/CUET 11.jpg",
  "/CUET 12.jpg",
  "/CUET 13.avif",
  "/CUET 14.jpg"
];

export default function CuetCommercePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* HERO SECTION */}
        <section className="container mx-auto px-6 max-w-6xl mb-16 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold tracking-wide uppercase">
            Top University Gateway
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 tracking-tight leading-[1.1] text-center md:text-left">
              Common University Entrance Test <br className="hidden md:block" /> (CUET)
            </h1>
            <div className="flex-shrink-0 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm transition-transform hover:scale-105 duration-500 flex items-center justify-center">
              <img
                src="/CUET Logo.png"
                alt="CUET Logo"
                className="w-40 h-40 md:w-56 md:h-56 object-contain mix-blend-multiply"
              />
            </div>
          </div>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed mb-6">
            Crack CUET UG and secure admission in top universities like Delhi University, BHU, JNU, Jamia and other leading central universities.
          </p>


        </section>

        {/* PAGE CONTENT */}
        <section className="container mx-auto px-6 max-w-6xl space-y-12">

          {/* 1. Introduction to CUET */}
          <div className="bg-indigo-950 rounded-[2.5rem] p-10 md:p-14 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full translate-x-12 -translate-y-12 transition-transform duration-500 group-hover:scale-110" />
            <div className="max-w-4xl relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Info className="w-6 h-6 text-indigo-400" />
                Introduction to CUET
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-medium">
                The Common University Entrance Test (CUET-UG) is the national entrance exam conducted by NTA for admission to undergraduate programs in central and participating universities across India. Commerce students appear for CUET to get admission into courses such as B.Com, B.Com (Hons), BBA, BMS, Economics and other management-related programs.
              </p>
            </div>
          </div>

          {/* 2. CUET Commerce – Exam Overview (Icon Based Tiles) */}
          <div className="bg-indigo-950 rounded-[2.5rem] p-10 md:p-14 border border-sky-500/30 shadow-[0_0_30px_rgba(14,165,233,0.08)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-bl-full translate-x-12 -translate-y-12 transition-transform duration-500 group-hover:scale-110" />
            <div className="max-w-5xl relative z-10">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <Info className="w-6 h-6 text-sky-400" />
                CUET Commerce – Exam Overview
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { icon: Building2, label: "Conducting Body", value: "NTA", borderClass: "border-indigo-500/30", hoverBorder: "hover:border-indigo-500/60", bgClass: "bg-indigo-500/15", textClass: "text-indigo-400" },
                  { icon: Monitor, label: "Exam Mode", value: "Computer Based", borderClass: "border-sky-500/30", hoverBorder: "hover:border-sky-500/60", bgClass: "bg-sky-500/15", textClass: "text-sky-400" },
                  { icon: Clock, label: "Frequency", value: "Once a year", borderClass: "border-emerald-500/30", hoverBorder: "hover:border-emerald-500/60", bgClass: "bg-emerald-500/15", textClass: "text-emerald-400" },
                  { icon: Target, label: "Max Subjects", value: "Up to 5 subjects", borderClass: "border-amber-500/30", hoverBorder: "hover:border-amber-500/60", bgClass: "bg-amber-500/15", textClass: "text-amber-400" },
                  { icon: Timer, label: "Duration", value: "60 mins per paper", borderClass: "border-rose-500/30", hoverBorder: "hover:border-rose-500/60", bgClass: "bg-rose-500/15", textClass: "text-rose-400" },
                  { icon: Milestone, label: "Exam Window", value: "May every year", borderClass: "border-purple-500/30", hoverBorder: "hover:border-purple-500/60", bgClass: "bg-purple-500/15", text: "text-purple-400" },
                ].map((stat, i) => (
                  <div key={i} className={`bg-slate-800/50 border ${stat.borderClass} ${stat.hoverBorder} rounded-2xl p-4 flex flex-col items-center text-center gap-3 hover:bg-slate-800 transition-colors`}>
                    <div className={`w-10 h-10 rounded-full ${stat.bgClass} flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.textClass || stat.text}`} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className="text-sm font-semibold text-white">{stat.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Why CUET is Important for Commerce Students */}
          <div className="pt-8">
            <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-10 text-center italic">Why CUET is Important for Commerce Students</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Access to Top Universities",
                  icon: Globe,
                  color: "emerald",
                  desc: "Admission to prestigious universities such as Delhi University, BHU, JNU, Jamia Millia Islamia and many central universities."
                },
                {
                  title: "Single Entrance for Multiple Universities",
                  icon: Network,
                  color: "sky",
                  desc: "One exam score can be used for admission into 100+ universities and thousands of undergraduate programs."
                },
                {
                  title: "Wide Range of Commerce Courses",
                  icon: BookMarked,
                  color: "amber",
                  desc: "Students can pursue B.Com (Hons), B.Com (General), BBA / BMS, Economics, and Banking & Finance related courses."
                },
              ].map((card, idx) => (
                <div key={idx} className={`bg-indigo-950 rounded-[2.5rem] p-10 border shadow-[0_0_25px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden group ${idx === 0 ? "border-emerald-500/30" : idx === 1 ? "border-sky-500/30" : "border-amber-500/30"
                  }`}>
                  <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full translate-x-8 -translate-y-8 ${idx === 0 ? "bg-emerald-500/10" : idx === 1 ? "bg-sky-500/10" : "bg-amber-500/10"
                    }`} />
                  <div className="relative z-10 flex flex-col h-full">
                    <card.icon className={`w-10 h-10 mb-6 ${idx === 0 ? "text-emerald-400" : idx === 1 ? "text-sky-400" : "text-amber-400"
                      }`} />
                    <h4 className="text-xl font-bold text-white mb-4">{card.title}</h4>
                    <p className="text-slate-300 text-sm font-medium leading-relaxed mt-auto">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. CUET Commerce Exam Structure */}
          <div className="bg-white rounded-[2.5rem] p-10 md:p-14 border border-slate-200 shadow-sm relative overflow-hidden">
            <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-10 text-center italic">CUET Exam Structure</h3>
            <p className="text-center text-slate-500 text-sm font-medium mb-10">CUET consists of 3 main sections tailored for different course evaluations.</p>

            <div className="grid md:grid-cols-3 gap-6 relative z-10">
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
                  <Languages className="w-6 h-6 text-indigo-700" />
                </div>
                <h4 className="text-lg font-bold text-indigo-950 mb-3">Section I – Language Test</h4>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  English or other listed languages. Tests reading comprehension, vocabulary, and grammar.
                </p>
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
                  <BookOpen className="w-6 h-6 text-indigo-700" />
                </div>
                <h4 className="text-lg font-bold text-indigo-950 mb-3">Section II – Domain Subjects</h4>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  Students select commerce subjects (like Accountancy, Business Studies, Economics) based on university course requirements.
                </p>
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center mb-6">
                  <BrainCircuit className="w-6 h-6 text-indigo-700" />
                </div>
                <h4 className="text-lg font-bold text-indigo-950 mb-3">Section III – General Test</h4>
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  Quantitative ability, reasoning, general knowledge and logical reasoning. Critical for BBA/BMS and many general degree courses.
                </p>
              </div>
            </div>
          </div>

          {/* 5 & 6. SYLLABUS EXPLORER SECTION */}
          <div id="syllabus" className="pt-12 scroll-mt-24">
            <h2 className="text-3xl md:text-[2.5rem] font-serif text-slate-900 mb-10 text-center italic">CUET Commerce Syllabus Explorer</h2>
            <CuetSyllabusExplorer />
          </div>

          {/* 7. CUET Exam Pattern (Comparison Table) */}
          <div className="pt-12">
            <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-10 text-center italic">CUET Exam Pattern Overview</h3>
            <div className="overflow-hidden rounded-3xl border border-indigo-800/40 shadow-xl bg-indigo-950 max-w-4xl mx-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950 text-white border-b border-slate-800">
                    <th className="p-6 text-sm font-bold uppercase tracking-widest border-r border-slate-800">Paper</th>
                    <th className="p-6 text-sm font-bold uppercase tracking-widest border-r border-slate-800 text-center">Questions</th>
                    <th className="p-6 text-sm font-bold uppercase tracking-widest border-r border-slate-800 text-center">Marks</th>
                    <th className="p-6 text-sm font-bold uppercase tracking-widest text-center">Time</th>
                  </tr>
                </thead>
                <tbody className="text-white font-medium">
                  <tr className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-6 border-r border-slate-800 flex items-center gap-3">
                      <Languages className="w-5 h-5 text-indigo-400" /> Language
                    </td>
                    <td className="p-6 border-r border-slate-800 text-center">50 (Attempt 40)</td>
                    <td className="p-6 border-r border-slate-800 text-center">200</td>
                    <td className="p-6 text-center text-slate-300">45 mins</td>
                  </tr>
                  <tr className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <td className="p-6 border-r border-slate-800 flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-emerald-400" /> Domain Subject
                    </td>
                    <td className="p-6 border-r border-slate-800 text-center">50 (Attempt 40)</td>
                    <td className="p-6 border-r border-slate-800 text-center">200</td>
                    <td className="p-6 text-center text-slate-300">45-60 mins</td>
                  </tr>
                  <tr className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-6 border-r border-slate-800 flex items-center gap-3">
                      <BrainCircuit className="w-5 h-5 text-amber-400" /> General Test
                    </td>
                    <td className="p-6 border-r border-slate-800 text-center">60 (Attempt 50)</td>
                    <td className="p-6 border-r border-slate-800 text-center">250</td>
                    <td className="p-6 text-center text-slate-300">60 mins</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8. Best CUET Subject Combination for Commerce */}
          <div className="pt-12">
            <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-10 text-center italic">Best CUET Subject Combinations</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { target: "For B.Com (Hons)", subjects: ["Accountancy", "Business Studies", "Economics", "English"], color: "emerald", icon: Milestone },
                { target: "For BBA / BMS", subjects: ["Business Studies", "Economics", "English", "General Test"], color: "sky", icon: Target },
                { target: "For Economics Programs", subjects: ["Economics", "Mathematics", "English"], color: "rose", icon: Activity }
              ].map((combo, idx) => {
                const Icon = combo.icon;
                return (
                  <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${combo.color}-50`}>
                        <Icon className={`w-6 h-6 text-${combo.color}-600`} />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900">{combo.target}</h4>
                    </div>
                    <ul className="space-y-3">
                      {combo.subjects.map(sub => (
                        <li key={sub} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                          <CheckCircle2 className={`w-4 h-4 text-${combo.color}-500`} />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 9. Top Universities Accepting CUET Score */}
          <div className="py-16">
            <h3 className="text-3xl md:text-4xl font-serif text-slate-900 mb-14 text-center tracking-tight italic">Top Universities Accepting CUET Score</h3>
            <div className="max-w-6xl mx-auto columns-1 md:columns-3 gap-8">
              <ul className="space-y-4">
                {[
                  "University of Delhi",
                  "Banaras Hindu University",
                  "Jamia Millia Islamia",
                  "Aligarh Muslim University",
                  "Babasaheb Bhimrao Ambedkar University",
                  "Jawaharlal Nehru University",
                  "University of Hyderabad",
                  "Central University of Rajasthan",
                  "Central University of Punjab",
                  "Central University of Haryana",
                  "Central University of South Bihar",
                  "Central University of Jammu",
                  "Central University of Kerala",
                  "Central University of Karnataka",
                  "Central University of Tamil Nadu",
                  "Central University of Jharkhand",
                  "Central University of Gujarat",
                  "Central University of Andhra Pradesh",
                  "Central University of Himachal Pradesh",
                  "Central University of Odisha"
                ].map((uni, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 bg-white p-4 rounded-xl shadow-sm border border-slate-100 break-inside-avoid mb-4">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                    <span className="font-medium">{uni}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-center text-slate-500 font-medium text-sm mt-8">And 100+ other Central, State, Deemed and Private Universities.</p>
          </div>

          {/* CAMPUS GALLERY SECTION */}
          <div className="py-16">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-14 text-center tracking-tight italic">
              CUET Campus Galleries
            </h3>
            <div className="columns-1 sm:columns-2 md:columns-3 gap-8 space-y-8 max-w-7xl mx-auto">
              {cuetCampusImages.map((src, i) => (
                <div key={i} className="break-inside-avoid hover:scale-[1.03] transition-all duration-300 flex items-center justify-center">
                  <img
                    src={src}
                    alt={`CUET Campus ${i + 1}`}
                    className="w-full h-auto object-contain mix-blend-multiply drop-shadow-sm hover:drop-shadow-xl rounded-2xl"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 10. CUET Preparation Strategy Section */}
          <div className="bg-indigo-950 rounded-[2.5rem] p-10 md:p-14 border border-indigo-800/40 shadow-2xl relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-10 translate-x-20 -translate-y-20" />

            <h3 className="text-3xl md:text-4xl font-serif text-white mb-10 text-center italic relative z-10">4-Step Preparation Roadmap</h3>

            <div className="grid md:grid-cols-4 gap-6 relative z-10">
              {[
                { step: "Step 1", title: "Map Subjects", desc: "Understand CUET syllabus and accurate subject mapping for your target universities." },
                { step: "Step 2", title: "Core Concepts", desc: "Focus on NCERT class 11–12 concepts thoroughly, as CUET is strictly NCERT based." },
                { step: "Step 3", title: "Mock Practice", desc: "Practice topic-wise mock tests and previous year questions to familiarize with CBT mode." },
                { step: "Step 4", title: "Speed & Accuracy", desc: "Improve speed and accuracy through timed full-length mock practice." },
              ].map((item, idx) => (
                <div key={idx} className="relative p-6 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border-l-2 hover:border-l-red-500">
                  <div className="text-5xl font-black text-red-500/20 absolute -top-4 right-4 transition-colors group-hover:text-red-500/40">{idx + 1}</div>
                  <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-3">{item.step}</div>
                  <h4 className="text-lg font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-sm font-medium text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 11. Final CTA Section */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-3xl p-8 md:p-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group mt-16 max-w-6xl mx-auto border border-blue-400/30">
            <div className="absolute -right-20 -top-20 opacity-30 blur-3xl pointer-events-none">
              <div className="w-64 h-64 bg-blue-400 rounded-full"></div>
            </div>

            <div className="relative z-10 text-center md:text-left flex-1 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-2 italic">
                Start Your CUET Commerce Preparation Today
              </h2>
              <p className="text-sm text-indigo-50 font-medium leading-relaxed tracking-wide">
                Structured preparation, expert mentorship, and mock tests to secure admission in top universities.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <Link href="/book-trial">
                <Button size="lg" className="h-14 px-8 rounded-full bg-green-500 text-black hover:bg-green-400 transition-all shadow-xl font-bold text-base border-none hover:-translate-y-1">
                  Book a Free Trial Session
                </Button>
              </Link>
            </div>
          </div>

          {/* Instagram Feed Section */}
          <div className="mt-16">
            <InstagramFeed
              widgetId="69a05efdbd655bf2914860ee8409039b"
              username="resultprep_cuet"
              profileUrl="https://www.instagram.com/resultprep_cuet/"
              description="Stay updated with news, exam strategies, and life at ResultPrep."
              hideGrid={true}
            />
          </div>

        </section>
      </main>
      <Footer />
    </div >
  )
}

function CuetSyllabusExplorer() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: "Accountancy", id: "accountancy", icon: Calculator },
    { label: "Business Studies", id: "bst", icon: Building2 },
    { label: "Economics", id: "eco", icon: Activity },
    { label: "Mathematics", id: "math", icon: Timer },
    { label: "General Test", id: "gt", icon: BrainCircuit },
  ];

  const syllabusData = [
    {
      title: "Accountancy Syllabus",
      topics: [
        "Partnership Accounts",
        "Company Accounts",
        "Shares & Debentures",
        "Financial Statement Analysis",
        "Not-for-Profit Organisations"
      ]
    },
    {
      title: "Business Studies Syllabus",
      topics: [
        "Business Environment",
        "Planning",
        "Organising",
        "Staffing",
        "Marketing",
        "Business Finance"
      ]
    },
    {
      title: "Economics Syllabus",
      topics: [
        "National Income",
        "Money and Banking",
        "Government Budget",
        "Determination of Income and Employment"
      ]
    },
    {
      title: "Mathematics / Applied Math",
      topics: [
        "Algebra",
        "Calculus",
        "Probability",
        "Trigonometry",
        "Coordinate Geometry"
      ]
    },
    {
      title: "General Test Syllabus",
      topics: [
        "Quantitative aptitude",
        "Logical reasoning",
        "General awareness",
        "Data interpretation"
      ]
    }
  ];

  return (
    <div className="bg-indigo-950 border border-indigo-800/40 rounded-2xl overflow-hidden max-w-5xl mx-auto shadow-2xl">
      {/* Tab Bar */}
      <div className="flex flex-wrap md:flex-nowrap" style={{ borderBottom: "2px solid #000" }}>
        {tabs.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = activeTab === idx;

          const ACTIVE_BG = "#1e1b4b"; // indigo-950
          const INACTIVE_BG = "#f97316"; // orange-500
          const HOVER_BG = "#ffffff";

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              style={{
                flex: "1 1 auto",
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
                minWidth: "140px"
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
              <Icon style={{ width: "15px", height: "15px", flexShrink: 0 }} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Panels */}
      <div className="relative overflow-hidden" style={{ minHeight: 300 }}>
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${activeTab * 100}%)` }}
        >
          {syllabusData.map((data, idx) => (
            <div key={idx} className="w-full shrink-0 p-8 md:p-12 h-full flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="w-4 h-4 text-slate-400" />
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em]">{data.title}</h4>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto w-full">
                <ul className="space-y-4">
                  {data.topics.map((topic, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-medium text-white group">
                      <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                        <ChevronRight className="w-3.5 h-3.5 text-orange-400 group-hover:text-white" />
                      </div>
                      <span className="text-slate-200">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
