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
    History,
    Zap,
    LayoutGrid,
    Target,
    Clock3,
    AlertCircle,
    CalendarCheck,
    ListTodo,
    CheckCircle2,
    Undo2,
    Scale,
    TrendingUp,
    Coffee,
    CloudLightning,
    BrainCircuit
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function BacklogBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 150);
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
                                The Backlog Rescue Plan: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Clear 3 Months in 15 Days</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 20, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    16 min read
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
                                        Backlogs are the silent killers of competitive exam preparation. They don't just sit there as unread pages; they manifest as a heavy psychological weight that drags down your current performance. You sit down to study "Current Affairs for October," but your brain whispers, "What about the 5 modules of Legal you skipped in July?" This guilt leads to <strong>Analysis Paralysis</strong>—where you spend more time worrying about what you haven't done than actually doing what you need to do today.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we've interviewed hundreds of students who felt they were "too far behind" to ever catch up. Our answer? You don't need a time machine; you need a <strong>Surgical Rescue Strategy</strong>. In this definitive 1500-word guide, we introduce the "Sandwich Method," the "Matrix of Omission," and a 15-day recovery plan to clear your backlog without compromising your current schedule. It's time to stop looking back with regret and start moving forward with momentum.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Matrix of Omission: Treasure vs. Trash</h2>
                                <section className="space-y-6">
                                    <p>
                                        The first step to clearing a backlog is <strong>Mummification</strong>. Many students try to "Go back to the beginning." They start reading April’s news in October word-for-word. This is a fatal error. Your time is limited, and your strategy must be ruthless.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                        <h4 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Target className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" /> The Audit: What to Keep</h4>
                                        <p className="text-base md:text-lg text-slate-500 mb-8 font-light italic leading-[1.6]">Not everything you missed is worth your time today. Divide your backlog into these two buckets:</p>
                                        <ul className="space-y-6">
                                            <li className="flex gap-4 group/item">
                                                <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-white" /></div>
                                                <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6]"><strong className="text-slate-900 border-b border-orange-200">TREASURE (Foundational):</strong> Topics that are prerequisites for future understanding. (e.g., You cannot solve 'Torts' without 'Negligence', and you cannot solve 'Quant' without 'Percentages'). These MUST be cleared.</p>
                                            </li>
                                            <li className="flex gap-4 group/item">
                                                <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><AlertCircle className="w-4 h-4 text-white" /></div>
                                                <p className="text-base md:text-lg text-slate-400 font-light leading-[1.6]"><strong className="text-slate-400 border-b border-slate-200">TRASH (Contextual):</strong> News from 6 months ago that is now obsolete, or repetitive practice sets for a chapter you already understand. <strong className="text-slate-600">MARK AS "COMPLETED" AND DELETE.</strong> Don't look back.</p>
                                            </li>
                                        </ul>
                                    </div>
                                    <p>
                                        By ruthlessly deleting the "Trash" category, you suddenly find your 3-month backlog has shrunk by 50%. This is the "Great Reset." You aren't "skipping" work; you are optimizing your <strong>Return on Time (ROT)</strong>.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">The "Sandwich Method"</h2>
                                <section className="space-y-6">
                                    <p>
                                        The biggest mistake students make is stopping their current studies to clear a backlog. "I'll finish July first, then I'll start November." <strong>The Result:</strong> By the time you finish July, you have a November backlog. You are stuck in a cycle of perpetual lateness.
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><LayoutGrid className="w-32 h-32 text-orange-400" /></div>
                                        <h4 className="text-2xl font-bold mb-8 text-orange-400 flex items-center gap-4 italic uppercase tracking-widest font-black">
                                            <Clock3 className="w-8 h-8" /> The 1:2:1 Daily Schedule
                                        </h4>
                                        <ul className="space-y-8">
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-sm uppercase shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">A</div>
                                                <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-orange-400">The Top Bread (Current):</strong> Spend the first 2 hours of your day on TODAY'S goals. Never let today become tomorrow's backlog.</p>
                                            </li>
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-sm uppercase shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">B</div>
                                                <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-blue-400">The Filling (Backlog):</strong> Spend exactly 90 minutes in the graveyard. Focus on ONE specific "Treasure" topic from the past.</p>
                                            </li>
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-sm uppercase shadow-lg shadow-emerald-600/20 group-hover:scale-110 transition-transform">C</div>
                                                <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-emerald-400">The Bottom Bread (Mock):</strong> Spend 1 hour applying current knowledge. This builds confidence and proves you are still "in the game."</p>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">The 15-Day "Operation Phoenix"</h2>
                                <section className="space-y-6">
                                    <p>
                                        Don't look at the mountain. Look at the next 15 steps. Here is how you systematically dismantle a 3-month backlog without losing your mind:
                                    </p>
                                    <div className="space-y-6 mt-8">
                                        {/* Block 1 */}
                                        <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-orange-200 transition-all duration-500 group">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-orange-100 group-hover:scale-110 transition-transform font-black text-2xl text-orange-600">01</div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Days 1-5: Base Foundation</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Finish every missed module of legal reasoning basics. These are the engines of your score. Without them, you cannot solve mocks. One concept per morning.</p>
                                            </div>
                                        </div>
                                        {/* Block 2 */}
                                        <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-500 group">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-blue-100 group-hover:scale-110 transition-transform font-black text-2xl text-blue-600">06</div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Days 6-10: Rapid GK Ingestion</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Instead of reading months of newspapers, use our <strong>Monthly Compendiums</strong>. Read only the Top 50 issues per month. Don't take notes; just highlight and move on.</p>
                                            </div>
                                        </div>
                                        {/* Block 3 */}
                                        <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-emerald-200 transition-all duration-500 group">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-emerald-100 group-hover:scale-110 transition-transform font-black text-2xl text-emerald-600">11</div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Days 11-15: Technical Gap-Fill</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Solve 15 practice sets for each chapter you skipped in Math or Logic. If you get 80% right, STOP. You don't need a full lecture if the result is already there.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Perfection is a Lie</h2>
                                <section className="space-y-6">
                                    <p>
                                        The most common trait of students who never clear their backlog is <strong>Perfectionism</strong>. They feel that if they can't study a topic in 100% detail, they shouldn't study it at all. 
                                    </p>
                                    <p>
                                        Understand this: A 70% understanding of 100% of the syllabus is VASTLY superior to a 100% understanding of only 50% of the syllabus. In the CLAT and IPMAT hall, breadth often beats depth. 
                                    </p>
                                    <p>
                                        Take a deep breath. Forgive yourself for the weeks you lost. The past version of you made some mistakes, but the version of you reading this is starting the Great Reset. That is all that matters. You’ve got this!
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 blur-[80px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                <Undo2 className="w-8 h-8 text-orange-400 group-hover:-rotate-45 transition-transform duration-500" /> "The Great Reset"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't build a monument to your mistakes. Build a bridge over them. Let us help you audit your progress today."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Analyze My Backlog <ChevronRight className="w-4 h-4" /></Link>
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
