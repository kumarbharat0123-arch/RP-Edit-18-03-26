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
    Scale,
    Library,
    Compass,
    Rocket,
    CheckCircle2,
    Target,
    Zap,
    TrendingUp,
    BookOpen,
    Clock3,
    Activity,
    Brain,
    ShieldCheck,
    Layout,
    Timer,
    History
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function BalanceBoardsBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 180);
    const [comments] = useState(getRandomComments(6));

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
                                The Dual-Focus Matrix: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Balancing Boards & Competitive Exams</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 2, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    15 min read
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
                                        If you are in Class 12, you are currently dealing with two very different academic universes simultaneously. Your school boards reward consistency, clean handwriting, and exhaustive syllabus completion based on NCERT. Your entrance exams like CLAT or IPMAT reward speed, brutal accuracy, and the ability to think on your feet. Trying to treat them the same way is <strong>The Great Mistake</strong>.
                                    </p>
                                    <p className="mt-6">
                                        The real goal is not "equal focus." It is the <strong>Strategic Allocation of Time</strong> based on demand, overlapping content, and psychological energy levels. Most toppers don't choose one over the other; they integrate them. In this 1500-word deep-dive, we break down the "Synergy Strategy," provide a high-yield schedule for the final six months, and show you how to maintain your rank without failing your pre-boards.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Understanding the Core Operational Difference</h2>
                                <section className="space-y-6">
                                    <p>
                                        Before you make a plan, you need to understand that these two systems require different "Brain Modes."
                                    </p>
                                     <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><Scale className="w-5 h-5 text-orange-600" /> Subjective vs. Objective</h4>
                                         <ul className="space-y-4 text-base md:text-lg font-light leading-[1.6] text-slate-600">
                                             <li className="flex gap-3">
                                                 <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 className="w-4 h-4 text-orange-600" /></div>
                                                 <span><strong>Boards (Production):</strong> You are tested on how well you can produce information. Detailed answers, diagrams, and step-by-step logic matter more than the final answer.</span>
                                             </li>
                                             <li className="flex gap-3">
                                                 <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 className="w-4 h-4 text-orange-600" /></div>
                                                 <span><strong>Entrance (Selection):</strong> You are tested on how well you can select the correct option. Guessing, elimination, and speed matter more than the "beauty" of the solution.</span>
                                             </li>
                                         </ul>
                                     </div>
                                    <p>
                                        Many students fail their entrance exams because they are "too academic"—they try to solve every math problem perfectly rather than using shortcuts. <strong>The Solution:</strong> Consciously switch your "Brain Mode" when you change your study desk.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6">The "Synergy Strategy": Finding the Overlap</h2>
                                <section className="space-y-6">
                                    <p>
                                        You don't prepare for these exams separately. You identify the <strong>Overlap Zones</strong>. 
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Library className="w-32 h-32 text-orange-400" /></div>
                                        <h4 className="text-2xl font-bold mb-6 text-orange-400 italic">The 3 Pillars of Overlap</h4>
                                         <ul className="space-y-6">
                                             <li className="flex gap-4">
                                                 <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-orange-600/30">01</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">English Mastery:</strong> Your Board English grammar and literature analysis build the foundation for CLAT's Reading Comprehension. Don't look at it as "School English"; look at it as "Reading Practice".</p>
                                             </li>
                                             <li className="flex gap-4">
                                                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-blue-600/30">02</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">GK & Social Sciences:</strong> If you are a Humanities student studying History/Polity for Boards, you are doing 50% of your Static GK for CLAT. Deep-dive into Ncert concepts; they are the "Search Queries" for CLAT examiners.</p>
                                             </li>
                                             <li className="flex gap-4">
                                                 <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-emerald-600/30">03</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">Quantitative Aptitude:</strong> If you take Math in school, your IPMAT Quant preparation is 40% done. Focus on the core logic in school, and the shortcuts will follow naturally.</p>
                                             </li>
                                         </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6">The 70/30 Time Split: A Survival Schedule</h2>
                                <section className="space-y-6">
                                    <p>
                                        Your week should be a tug-of-war between the two systems. Depending on the month, the tension on the rope changes.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                         <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-3xl relative overflow-hidden group hover:bg-white hover:shadow-xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl font-bold text-emerald-900 mb-2 italic uppercase tracking-tighter">Phase 1: Build (June - Oct)</h4>
                                             <p className="text-sm text-emerald-800 leading-relaxed font-black uppercase tracking-widest mb-4">70% Entrance / 30% Boards</p>
                                             <p className="text-base md:text-lg text-emerald-700 font-light leading-[1.6]">Spend 4-5 hours daily on Aptitude. Schools are relatively relaxed during this time. Finish 80% of your entrance syllabus now.</p>
                                         </div>
                                         <div className="p-8 bg-blue-50 border border-blue-100 rounded-3xl relative overflow-hidden group hover:bg-white hover:shadow-xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl font-bold text-blue-900 mb-2 italic uppercase tracking-tighter">Phase 2: Pivot (Nov - Jan)</h4>
                                             <p className="text-sm text-blue-800 leading-relaxed font-black uppercase tracking-widest mb-4">40% Entrance / 60% Boards</p>
                                             <p className="text-base md:text-lg text-blue-700 font-light leading-[1.6]">The season of Pre-Boards. Switch to "Maintenance Mode" for Aptitude (1 Mock/week + Daily News) and focus on Board completion.</p>
                                         </div>
                                    </div>
                                    <p className="text-sm italic text-slate-500 text-center font-medium mt-4">The ResultPrep Rule: Never go 0% on entrance. Even during Board exams, spend 30 minutes reading the newspaper. It keeps the "Logic Brain" alive.</p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Handling the "Pre-Board" Burnout</h2>
                                <section className="space-y-6">
                                    <p>
                                        January is often the month where students quit. They see their school marks falling and panic. <strong>Don't.</strong> Your school marks will improve naturally during the Board month (February/March) when you have 5-day gaps between exams.
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center border-dashed border-2 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <div className="shrink-0 bg-white p-6 rounded-3xl shadow-sm"><Timer className="w-10 h-10 text-orange-600" /></div>
                                         <p className="text-base md:text-lg italic text-slate-500 font-light leading-[1.6]">"Think of Pre-Boards as 'Pressure Training'. If you can manage a 2-hour CLAT mock on Saturday and a Physics pre-board on Monday, you have the mental resilience of a future CEO or Judge. The stress is a feature, not a bug."</p>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6">The "Night before the Board" Check</h2>
                                <section className="space-y-6">
                                    <p>
                                        How do you stay calm? By knowing your priorities. Write down a <strong>Hard Target</strong> for Boards (e.g., 90%) and a <strong>Rank Target</strong> for Entrance (e.g., AIR 500). If your Board preparation is hitting the 90% mark, don't feel guilty about spending 2 hours on your entrance mock. 
                                    </p>
                                    <p>
                                        Balance is not an external thing your teachers give you; it’s an internal calculation based on your own competence. Trust your data, not your anxiety.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">Final thoughts: The 5-Year Vision</h2>
                                <section className="space-y-6">
                                    <p>
                                        Remember why you are doing this. You are doing this because you want a seat in a premier institution that will define the next 40 years of your career. Boards are important for your resume, but your entrance rank is what gets you through the door.
                                    </p>
                                    <p>
                                        Stay organized. Use a planner. Be ruthless with your time. You are currently in the most difficult year of your student life, and if you can navigate this, you can navigate anything. The balance is worth the reward. Keep going!
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Compass className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Balanced Aspirant"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">Join our "Balance Batch" where we provide school-specific schedules and board-aligned study material.</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Talk to a Mentor <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share balance</span>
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
