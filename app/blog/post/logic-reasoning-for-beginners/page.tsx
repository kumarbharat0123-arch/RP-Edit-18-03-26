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
    Brain,
    Puzzle,
    Workflow,
    Compass,
    Users,
    Activity,
    CheckCircle2,
    Target,
    Zap,
    Search,
    DivideCircle,
    Eye,
    TrendingUp,
    Library,
    GitBranch,
    Network
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function LRBeginnerBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 60) + 150);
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
                                The Logic Handbook: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Mastering Reasoning from Scratch</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 8, 2024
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
                                        Logical Reasoning (LR) is often the most confusing section for beginners. Unlike Math, where you have formulas, or English, where you have grammar rules, LR feels like a "Black Box." You look at a puzzle about six people sitting around a circular table and you think, "How am I supposed to know who sits where?" If you are starting from scratch, the biggest mistake you can make is jumping straight into advanced puzzles without understanding the <strong>Grammar of Logic</strong>.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we believe that logical thinking is not an innate talent; it is a <strong>trained cognitive skill</strong>. In this 1500-word handbook, we provide a clear roadmap for the absolute beginner. We break down the three pillars of reasoning, explain the mechanical tools you need to solve complex sets, and show you how to train your brain to recognize patterns in the unstructured data of exams like CLAT and IPMAT. Welcome to the world of structured thinking—your journey to becoming a Master of Logic begins here.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The Three Pillars of Reasoning</h2>
                                <section className="space-y-6">
                                    <p>
                                        Before you start practice, you must understand what you are being tested on. Reasoning is generally divided into three distinct categories, each requiring a different mental "Software." Attempting a Critical Reasoning question with an Analytical mindset is a recipe for disaster.
                                    </p>
                                    <div className="grid md:grid-cols-3 gap-8">
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Puzzle className="w-6 h-6 text-orange-600" /></div>
                                            <h4 className="font-black text-slate-900 mb-3 italic uppercase tracking-tighter text-xl">Analytical</h4>
                                             <p className="text-base text-slate-500 leading-relaxed font-light">Arrangements, Blood Relations, and Direction Sense. This is about <strong>visualizing spatial data</strong> and creating mental maps.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Workflow className="w-6 h-6 text-blue-600" /></div>
                                            <h4 className="font-black text-slate-900 mb-3 italic uppercase tracking-tighter text-xl">Critical</h4>
                                             <p className="text-base text-slate-500 leading-relaxed font-light">Assumptions, Strengthening/Weakening, and Paradoxes. This is about <strong>evaluating the strength of arguments</strong>.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Network className="w-6 h-6 text-emerald-600" /></div>
                                            <h4 className="font-black text-slate-900 mb-3 italic uppercase tracking-tighter text-xl">Deductive</h4>
                                             <p className="text-base text-slate-500 leading-relaxed font-light">Syllogisms and Binary Logic. This is about <strong>identifying absolute truths</strong> based on given premises.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">Step 1: The Syllogism Strategy (Venn Diagrams)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Syllogisms are the "Math" of the logic section. They have fixed rules that never change. "All A are B" does not mean "All B are A." As a beginner, your best friend is the <strong>Venn Diagram</strong>. It allows you to see the logic instead of just reading it.
                                    </p>
                                    <div className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group hover:scale-[1.01] transition-transform duration-500">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><DivideCircle className="w-32 h-32 text-blue-400 group-hover:rotate-12 transition-transform duration-1000" /></div>
                                        <h4 className="text-2xl font-bold mb-8 text-blue-400 uppercase tracking-widest italic font-black underline decoration-blue-400/30 underline-offset-8">Mastering the 'Only a Few' Trap</h4>                                         <p className="text-base md:text-lg text-slate-300 mb-8 leading-[1.6] font-light">The newest trend in reasoning exams is "Only a few A are B." Beginners often miss that this statement carries <strong>double information</strong>:</p>
                                         <ul className="space-y-6 text-base md:text-lg font-mono italic">
                                             <li className="flex items-center gap-4"><div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div> <span className="text-blue-100">1. Positive: At least SOME A are B.</span></li>
                                             <li className="flex items-center gap-4"><div className="w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div> <span className="text-red-100">2. Negative: At least SOME A are NOT B.</span></li>
                                         </ul>
                                         <div className="mt-12 p-6 bg-blue-600/10 border border-blue-400/20 rounded-2xl">
                                             <p className="text-base md:text-lg text-blue-300 italic font-light leading-[1.6]">Beginner Secret: Always draw the "Possibility" diagram. If a conclusion is not true in EVERY SINGLE possible configuration, it is NOT a valid conclusion. Radical skepticism is your friend here.</p>
                                         </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">Step 2: Analytical Reasoning Foundations</h2>
                                <section className="space-y-6">
                                    <p>
                                        Don't touch a "Mixed Variable Matrix" puzzle until you have mastered the basics of <strong>Direction Sense</strong> and <strong>Blood Relations</strong>. Why? Because these two topics teach you the art of <strong>Effective Rough Work</strong>.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                            <h4 className="text-xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter font-black">The Family Tree Protocol</h4>
                                             <p className="text-base md:text-lg text-emerald-800 leading-[1.6] font-light italic">Use fixed symbols for speed. Square for Male, Circle for Female. Horizontal double-line for Married Couples. Vertical line for Generations. Never, ever guess a gender based on a name (e.g., 'Pat' or 'Shashi'). Rely only on the stated clues.</p>
                                        </div>
                                        <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                            <h4 className="text-xl font-bold text-blue-900 mb-4 italic uppercase tracking-tighter font-black">The Compass Reset</h4>
                                             <p className="text-base md:text-lg text-blue-800 leading-[1.6] font-light italic">In direction questions, always pre-draw the 'Star' (N, S, E, W and its conjugates) in a corner. Your brain will struggle with "North-West" vs "North-East" under time pressure; the paper remains objective.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Step 3: The Critical "Assumption" Test</h2>
                                <section className="space-y-6">
                                    <p>
                                        Critical Reasoning is often the deciding factor in top-tier results. As a beginner, the hardest concept to grasp is the "Assumption." An assumption is <strong>Hidden Oxygen</strong> for an argument—it is there, it's necessary, but it's invisible.
                                    </p>
                                    <div className="p-12 bg-white border-2 border-dashed border-orange-100 rounded-[3rem] shadow-xl relative group">
                                        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-orange-600/5 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                                        <h4 className="text-2xl font-bold text-orange-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter font-black"><Zap className="w-7 h-7 text-orange-600 animate-pulse" /> The Negation Master-Key</h4>                                         <p className="text-xl text-orange-900 italic mb-8 font-black leading-relaxed text-center">"To find if X is an assumption, simply kill it. If the argument dies with it, X is the assumption."</p>
                                         <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light px-8 border-l-2 border-orange-200">
                                             Step-by-step: Negate the option. (e.g., If the author says focus on speed, negate it to 'Speed is IRRELEVANT'). 
                                             If the negated statement makes the author's main conclusion utterly illogical or impossible, then that option is a mandatory assumption. This is the single most powerful tool for CR mastery.
                                         </p>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">The "Beginner to Pro" 90-Day Roadmap</h2>
                                <section className="space-y-8">
                                    <p>
                                        Reasoning talent is not found; it is built through consistent "Cognitive Friction." Here is our laboratory-tested phased approach:
                                    </p>
                                    <div className="space-y-6 mb-16">
                                        <div className="flex items-start gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-orange-200 transition-all duration-500">
                                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shrink-0 shadow-sm"><GitBranch className="w-8 h-8 text-orange-600" /></div>
                                            <div>
                                                <h4 className="font-black text-slate-900 mb-2 italic uppercase tracking-tighter text-xl underline decoration-orange-200 underline-offset-4">Phase 1: Concept Extraction</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic leading-[1.6] font-light">Day 1-20: Ignore the timer. Solve 100+ Syllogisms and 50 Directions questions. Your only goal is to understand the <strong>Internal Mechanics</strong> of why an answer is right.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-500">
                                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shrink-0 shadow-sm"><Puzzle className="w-8 h-8 text-blue-600" /></div>
                                            <div>
                                                <h4 className="font-black text-slate-900 mb-2 italic uppercase tracking-tighter text-xl underline decoration-blue-200 underline-offset-4">Phase 2: The Grid Mastery</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic leading-[1.6] font-light">Day 21-50: Introduce Puzzles. Learn the 'Tabular Matrix' for linear arrangements and the 'Thread Method' for circles. Aim for 4 varied puzzles every single day.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-emerald-200 transition-all duration-500">
                                            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shrink-0 shadow-sm"><TrendingUp className="w-8 h-8 text-emerald-600" /></div>
                                            <div>
                                                <h4 className="font-black text-slate-900 mb-2 italic uppercase tracking-tighter text-xl underline decoration-emerald-200 underline-offset-4">Phase 3: The Critical Sprint</h4>
                                                <p className="text-base md:text-lg text-slate-500 italic leading-[1.6] font-light">Day 51-90: High-stakes Critical Reasoning. Focus on the 'Flaw' in arguments and 'Parallel Reasoning' structures. This is where the top ranks are made.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black underline decoration-orange-200 underline-offset-8">Final thoughts: The Reflex of Logic</h2>
                                <section className="space-y-6">
                                    <p>
                                        Logical Reasoning is ultimately a game of <strong>Pattern Recognition</strong>. The more variations you expose your brain to, the faster your reflexes become. A "new" puzzle you see in the exam is usually just three familiar patterns stitched together in a clever way. 
                                    </p>
                                    <p>
                                        Stay patient. You will experience 'Plateaus' where your score doesn't move for weeks. This is normal. Your brain is building new neural pathways. Keep your rough work clean, keep your symbols consistent, and never settle for an answer without knowing 100% why the other four options are wrong.
                                    </p>
                                    <p>
                                        We invite you to join our specialized Reasoning Lab where we help beginners become logical masters. Let's start building your rank today.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-4 italic font-black tracking-tighter">
                                                <Target className="w-8 h-8 text-orange-400 group-hover:scale-110 transition-transform duration-500" /> "The Logic Advantage"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Want to learn directly from the NLU and IIM alumni who built these frameworks? Skip the struggle and enter the elite tier of reasoning."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Analyze My Logic <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share logic</span>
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
