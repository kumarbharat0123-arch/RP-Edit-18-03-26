"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { 
    Calendar, 
    Clock, 
    ArrowLeft, 
    ChevronRight,
    Circle,
    Heart,
    MessageCircle,
    Share2,
    Send,
    Twitter,
    Linkedin,
    Facebook,
    MessageSquare,
    BarChart3,
    Target,
    Activity,
    ClipboardCheck,
    TrendingUp,
    Zap,
    Search,
    Divide,
    Brain,
    Rocket,
    CheckCircle2,
    AlertCircle,
    Gauge,
    LayoutGrid,
    LineChart,
    History as HistoryIcon
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function MockAnalysisBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100) + 300);
    const [comments] = useState(getRandomComments(9));

    const toggleLike = () => {
        setLiked(!liked);
        setLikeCount(prev => liked ? prev - 1 : prev + 1);
    };

    return (
        <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100 selection:text-orange-900">
            <Navbar />
            
            <main className="flex-grow pt-24 pb-24 overflow-hidden">
                <article>
                    {/* Hero Section */}
                    <header className="relative py-12 md:py-20 overflow-hidden border-b border-slate-100 text-center">
                        <div className="absolute inset-0 -z-10 bg-slate-50">
                            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-200/40 blur-[120px]"></div>
                            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/40 blur-[120px]"></div>
                        </div>

                        <div className="container mx-auto px-6">
                            <Link href="/blog" className="inline-flex items-center text-orange-600 font-bold mb-6 hover:gap-2 transition-all group px-5 py-1.5 rounded-full bg-white shadow-sm border border-slate-100 text-sm">
                                <ArrowLeft className="w-3.5 h-3.5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Blog
                            </Link>
                            
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 leading-tight tracking-tight max-w-4xl mx-auto">
                                The 2:1 Rule: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Mastering Mock Test Analysis</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 22, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    18 min read
                                </span>
                            </div>
                        </div>
                    </header>

                    <div className="container mx-auto px-6 py-16">
                        <div className="max-w-3xl mx-auto">
                            
                            {/* BODY CONTENT */}
                            <div className="text-base md:text-lg leading-[1.6] text-slate-600 font-light space-y-12">
                                
                                <section>
                                    <p className="first-letter:text-7xl first-letter:font-serif first-letter:text-orange-600 first-letter:float-left first-letter:mr-4 first-letter:mt-1">
                                        Giving a mock test is like looking into a mirror. It shows you exactly where you stand, but it doesn't fix the flaws it reveals. Most students treat mocks as a "Score-Generator," and if the score is low, they fall into a spiral of anxiety. The truth is that giving the mock is only 20% of the work. The remaining 80% happens during the <strong>Deep Analysis Phase</strong>. If you solve a 2-hour mock, you must spend at least 4 hours analyzing it. This is the "2:1 Rule" that separates NLUs from the rest.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we've helped hundreds of aspirants jump from the 70th to the 99th percentile, and the catalyst is always a change in their analysis framework. In this 1500-word deep-dive, we break down the "Mistake Taxonomy," introduce the "3-Cycle Re-solve" method, and show you how to turn every red mark into a tactical advantage. Stop fearing the mirror; start using it as a surgical roadmap to your dream NLU or IIM.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Mistake Taxonomy: Category is King</h2>
                                <section className="space-y-6">
                                    <p>
                                        When you see a wrong answer, your first reaction is often emotional. Your second should be <strong>Clinical</strong>. Why did you get it wrong? Every error in a mock test falls into one of three critical buckets:
                                    </p>
                                     <div className="grid md:grid-cols-3 gap-6">
                                         <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Brain className="w-6 h-6 text-red-600" /></div>
                                             <h4 className="font-bold text-slate-900 mb-3 italic tracking-tighter uppercase">L1: Conceptual</h4>
                                             <p className="text-base text-slate-500 leading-[1.6] italic font-light">"I didn't know the law." (e.g., You didn't know 'Strict Liability' doesn't apply to acts of God). <strong className="text-red-600 font-bold decoration-red-200 underline underline-offset-4">Fix: Topic re-learning.</strong></p>
                                         </div>
                                         <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Clock className="w-6 h-6 text-blue-600" /></div>
                                             <h4 className="font-bold text-slate-900 mb-3 italic tracking-tighter uppercase">L2: Tactical</h4>
                                             <p className="text-base text-slate-500 leading-[1.6] italic font-light">"I spent 5 minutes on a puzzle and still failed." This is a failure of <strong>Ego Management</strong>. <strong className="text-blue-600 font-bold decoration-blue-200 underline underline-offset-4">Fix: Skipping drills.</strong></p>
                                         </div>
                                         <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Zap className="w-6 h-6 text-emerald-600" /></div>
                                             <h4 className="font-bold text-slate-900 mb-3 italic tracking-tighter uppercase">L3: Execution</h4>
                                             <p className="text-base text-slate-500 leading-[1.6] italic font-light">"I misread 'not unconstitutional'." This is a biological failure of focus. <strong className="text-emerald-600 font-bold decoration-emerald-200 underline underline-offset-4">Fix: Concentration hacks.</strong></p>
                                         </div>
                                     </div>
                                    <p>
                                        Most students ignore L2 and L3, focusing only on L1. But in the final 30 days, L2 (Tactical) is where the biggest score jumps happen.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">The "3-Cycle Re-solve" System</h2>
                                <section className="space-y-6">
                                    <p>
                                        Don't just read the solutions. Your brain will trick you into thinking it "understands" when it's really just "recognizing" the answer. Use this 3-cycle system:
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><LineChart className="w-32 h-32 text-blue-400" /></div>
                                        <h4 className="text-2xl font-bold mb-6 text-blue-400 uppercase tracking-widest italic font-black">The Reconstruction Protocol:</h4>
                                         <ul className="space-y-8">
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">A</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-blue-400">The Blind Re-solve:</strong> Re-try every wrong/unanswered question without looking at the solution and without a timer. If you get it right, your problem is <strong>Pressure/Speed</strong>, not knowledge.</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">B</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-blue-400">The Option Audit:</strong> For every question you got wrong, identify the "Distractor" option. Why did the examiner put it there? Understanding the trap is more important than knowing the escape.</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">C</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-blue-400">The "I Got It Right" Audit:</strong> Did you guess any answers? If yes, treat them as <strong>WRONG</strong>. Lucky guesses won't happen on exam day; conceptual clarity will.</p>
                                             </li>
                                         </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">The Order of Attempt: Optimizing mental Battery</h2>
                                <section className="space-y-6">
                                    <p>
                                        Your brain is a battery. It starts at 100% and drops to 20% by the 120th minute. Analysis allows you to see which sections are "Sectional Vampires"—sections that drain your energy without giving marks.
                                    </p>
                                     <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                          <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                          <h4 className="text-xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter decoration-emerald-200 underline underline-offset-8">The "Brain Refresh" Point</h4>
                                          <p className="text-base md:text-lg text-emerald-800 leading-[1.6] italic font-light">"If your accuracy in Logic drops after 60 minutes of Legal, then Legal is creating 'Mental Residue'. Move Logic earlier in your sequence. Your order should be based on your **Energy Curve**, not convention."</p>
                                     </div>
                                    <p>
                                        Compare your **Sectional Time vs. Result**. A section that takes 25% of your time but provides only 10% of your marks is a parasite. Invest your minutes where the 'Yield' is highest.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Data over Emotion</h2>
                                <section className="space-y-6">
                                    <p>
                                        A mock score is just a snapshot in time. It doesn't define your destiny. Treat your mock reports like a doctor treats a blood test. It isn't "Bad" or "Good"; it is just <strong>Data</strong>. 
                                    </p>
                                    <p>
                                        The most successful students are those who can look at a 60/150 score and calmly say, "Okay, I missed 20 marks in Legal because of 'Intention'. I will fix that tomorrow." 
                                    </p>
                                    <p>
                                        The NLU seat is won in the quiet hours after the mock is over. Stay clinical, stay curious, and keep auditing your mistakes. We'll see you at the leaderboard!
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <HistoryIcon className="w-8 h-8 text-orange-400 group-hover:rotate-45 transition-transform duration-500" /> "The Future Mirror"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't just give mocks. Analyze them with professional precision. Request our NLU-grade Mock Analysis framework today."</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-emerald-600/20 uppercase tracking-widest">Improve My Analysis <ChevronRight className="w-4 h-4" /></Link>
                                         </div>
                                     </div>
                                </section>

                             </div>

                            {/* Engagement Section */}
                            <div className="mt-24 pt-12 border-t border-slate-100 font-sans">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                                    <div className="flex items-center gap-6">
                                        <button 
                                            onClick={toggleLike}
                                            className={`flex items-center gap-2 px-6 py-2.5 rounded-full border border-slate-200 transition-all ${liked ? "bg-red-50 border-red-200 text-red-600" : "bg-white text-slate-600 hover:border-red-200 hover:text-red-500"}`}
                                        >
                                            <Heart className={`w-5 h-5 ${liked ? "fill-red-600" : ""}`} />
                                            <span className="font-bold">{likeCount}</span>
                                        </button>
                                        <div className="flex items-center gap-2 text-slate-400 font-bold text-sm">
                                            <MessageCircle className="w-5 h-5 text-slate-300" />
                                            <span>{comments.length} Comments</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-400">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share journey</span>
                                        <div className="flex items-center gap-2">
                                            <button className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-orange-50 hover:text-orange-600 transition-colors"><Twitter className="w-4 h-4" /></button>
                                            <button className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-orange-50 hover:text-orange-600 transition-colors"><Linkedin className="w-4 h-4" /></button>
                                            <button className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center border border-orange-600 hover:bg-orange-700 transition-colors"><Share2 className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                </div>
                                <BlogComments comments={comments} />
                            </div>
                        </div>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    )
}
