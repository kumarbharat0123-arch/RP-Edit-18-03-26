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
    Globe,
    Zap,
    Target,
    Brain,
    Rocket,
    CheckCircle2,
    Library,
    Search,
    BookOpen,
    TrendingUp,
    ShieldCheck,
    History,
    Anchor,
    Box,
    Globe2,
    Map
} from "lucide-react"
import Link from "next/link"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"

export default function CurrentAffairsStrategyBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 400) + 150);
    const [comments] = useState(getRandomComments(Math.floor(Math.random() * 2) + 6));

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
                                The 360° Vision: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Current Affairs Strategy for CLAT</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 18, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    17 min read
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
                                        Current Affairs and General Knowledge are the most unpredictable sections of the CLAT paper. One year, it’s all about International Relations; the next, it’s about deep Constitutional amendments or obscure environmental treaties. Most students make the mistake of trying to "memorize" 1000+ one-liners from random PDF compendiums. This is a recipe for disaster. CLAT doesn't test your memory; it tests your <strong>Depth of Understanding</strong> and your ability to link disparate events.
                                    </p>
                                    <p className="mt-6">
                                        In the new passage-based pattern, the questions are designed to check if you know the "Why" and "How" behind a "What." If a question is about the G20, the sub-questions will ask about the history of the group, its previous chairs, and its impact on Global South diplomacy. In this 1500-word strategy, we introduce the "360-Degree Cluster Method," reveal the source hierarchy used by AIR-1 rankers, and show you how to build a mental map of global events. Stop memorizing; start analyzing.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The "Cluster Method": Categorizing the Chaos</h2>
                                <section className="space-y-6">
                                    <p>
                                        The news is a chaotic stream of information. To master it, you must bin it into <strong>Clusters</strong>. A cluster is a group of related events that span several months. By studying in clusters, you prevent your brain from becoming a junk drawer of isolated facts.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-2xl font-bold text-orange-600 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><Globe2 className="w-6 h-6" /> Global Geopolitics</h4>
                                             <p className="text-base text-slate-500 leading-relaxed italic mb-6 font-light">"Focus on India's neighborhood, global summits (G20, BRICS, SCO), and the changing architecture of world power."</p>
                                             <ul className="space-y-4 text-base font-light">
                                                 <li className="flex items-center gap-3 group/item"><CheckCircle2 className="w-4 h-4 text-orange-400 group-hover/item:scale-125 transition-transform" /> <span className="font-bold border-b border-orange-100">Historical Root:</span> Never study a conflict without its 50-year history.</li>
                                                 <li className="flex items-center gap-3 group/item"><CheckCircle2 className="w-4 h-4 text-orange-400 group-hover/item:scale-125 transition-transform" /> <span className="font-bold border-b border-orange-100">Key Figures:</span> Know the names of key leaders/treaties/ambassadors.</li>
                                             </ul>
                                        </div>
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-2xl font-bold text-blue-600 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><ShieldCheck className="w-6 h-6" /> Juridical Evolution</h4>
                                             <p className="text-base text-slate-500 leading-relaxed italic mb-6 font-light">"Important Supreme Court Judgments, Bills introduced in Parliament, and fundamental Constitutional shifts."</p>
                                             <ul className="space-y-4 text-base font-light">
                                                 <li className="flex items-center gap-3 group/item"><CheckCircle2 className="w-4 h-4 text-blue-400 group-hover/item:scale-125 transition-transform" /> <span className="font-bold border-b border-blue-100">Static Linkage:</span> Connect current cases to relevant Articles (14, 19, 21).</li>
                                                 <li className="flex items-center gap-3 group/item"><CheckCircle2 className="w-4 h-4 text-blue-400 group-hover/item:scale-125 transition-transform" /> <span className="font-bold border-b border-blue-100">Precedent Mapping:</span> Know the 'Old Case' that the 'New Case' modified.</li>
                                             </ul>
                                        </div>
                                    </div>
                                    <p className="text-sm italic text-slate-500 text-center font-black uppercase tracking-widest mt-8 flex items-center justify-center gap-3"><Zap className="w-5 h-5 text-orange-600 animate-pulse" /> ResultPrep Pro Tip: Mark 'Passage-Candidates' by their news frequency.</p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">Source Hierarchy: Precision vs. Volume</h2>
                                <section className="space-y-6">
                                    <p>
                                        You are drowning in sources. Telegram channels, YouTube marathons, and app notifications—everyone is shouting. You need a <strong>Clean Intake Pipeline</strong> to avoid "Information Paralysis."
                                    </p>
                                    <div className="space-y-8 mt-12 mb-16">
                                        <div className="flex gap-8 group">
                                            <div className="w-16 h-16 rounded-3xl bg-slate-900 flex items-center justify-center shrink-0 shadow-2xl group-hover:rotate-12 transition-transform duration-500"><BookOpen className="w-8 h-8 text-white" /></div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter font-black">Level 1: The Daily Filter</h4>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light">Read *The Hindu* or *IE* editorials daily. Do not take notes yet. Just build a <strong>Neural Context</strong> for the week's events. This makes your monthly revision 5x faster.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-8 group text-right flex-row-reverse">
                                            <div className="w-16 h-16 rounded-3xl bg-orange-600 flex items-center justify-center shrink-0 shadow-2xl group-hover:-rotate-12 transition-transform duration-500"><Library className="w-8 h-8 text-white" /></div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter font-black">Level 2: The Deep Dive</h4>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light">Use our monthly "GK Master-Sets". Spend the first week of every month converting the previous month's events into <strong>Spider-Notes</strong>. One page per major topic.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-8 group">
                                            <div className="w-16 h-16 rounded-3xl bg-blue-600 flex items-center justify-center shrink-0 shadow-2xl group-hover:rotate-12 transition-transform duration-500"><Rocket className="w-8 h-8 text-white" /></div>
                                            <div>
                                                <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter font-black">Level 3: The Edge</h4>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light">Every Sunday, give a timed GK quiz. This tests <strong>Active Recall</strong>. If you miss a question, go back to the source and read the 'Why' behind the error.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">Retention: The "Teach-Back" Hack</h2>
                                <section className="space-y-6">
                                    <p>
                                        How do you stop information from leaking? Simple: <strong>Teach it.</strong> Find a friend, a junior, or even a mirror, and explain a complex topic like "The Israel-Palestine Conflict" or "The UCC Debate" in under 5 minutes without looking at your notes.
                                    </p>
                                    <div className="p-12 bg-emerald-50 border border-emerald-100 rounded-[3rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-700">
                                         <Brain className="w-14 h-14 text-emerald-600 mb-6 group-hover:scale-110 transition-transform" />
                                         <h4 className="text-2xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter font-black underline decoration-emerald-200 underline-offset-8">Cognitive Consolidation</h4>
                                          <p className="text-base md:text-lg text-emerald-800 leading-[1.6] font-light">If you cannot explain a concept to a 10-year-old, you haven't understood it well enough for CLAT. The exam will ask you to identify the 'Flaw' in an argument or the 'Assumption' in a claim; you need absolute narrative clarity for that level of reasoning.</p>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Final thoughts: GK is a Compound Interest</h2>
                                <section className="space-y-6">
                                    <p>
                                        You cannot finish GK in the last 15 days. It is a long-term investment that pays off in the final minutes of the exam. If you read for just 30 minutes every day for 6 months, you will have a "Knowledge Base" that is impenetrable and provides a massive psychological edge.
                                    </p>
                                    <p>
                                        In the exam hall, when the GK section arrives, you should feel a sense of <strong>Calm Confidence</strong>. You aren't guessing; you are recognizing. You spend 8 minutes in this section and gain 30+ marks. That is the power of the 360-degree strategy. It allows you to buy time for the brutal Math or Logic sections.
                                    </p>
                                    <p>
                                        Trust your brain. It is better at remembering stories than lists. Feed it stories, connect the dots, and the ranks will follow. Good luck, future NLU-ite!
                                    </p>
                                    <div className="p-16 bg-slate-900 text-white rounded-[4rem] mt-24 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-4xl font-serif mb-8 flex items-center justify-center gap-4 italic font-black tracking-tighter">
                                                <Globe className="w-10 h-10 text-orange-400 group-hover:rotate-180 transition-transform duration-1000" /> "The Master Plan"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed font-light mb-10 italic">"Don't leave your current affairs to the last minute. Get a personalized roadmap and the elite sources that toppers use."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Master Current Affairs <ChevronRight className="w-4 h-4" /></Link>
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
                                        <div className="flex items-center gap-2 text-slate-400 font-bold text-sm font-sans">
                                            <MessageCircle className="w-5 h-5 text-slate-300" />
                                            <span>{comments.length} Comments</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-400">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share knowledge</span>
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
