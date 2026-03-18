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
    BookOpen,
    Languages,
    MessageCircle as MessageCircleIcon,
    PenTool,
    CheckCircle2,
    Target,
    Zap,
    TrendingUp,
    Search,
    Brain,
    Rocket,
    Activity,
    Compass,
    Library,
    UserCircle,
    Terminal
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function IPMATVerbalBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 80) + 220);
    const [comments] = useState(getRandomComments(7));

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
                                The High-Scorer's Guide: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Mastering IPMAT Verbal Ability</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 25, 2024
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
                                        For many IPMAT aspirants, the Verbal Ability (VA) section is often seen as the "Low-Hanging Fruit." Unlike the Quantitative Aptitude section, which can be brutal and unpredictable, VA offers a chance to secure a top-100 rank with <strong>Consistent Technical Preparation</strong>. If you look at IIM Indore toppers, you'll see that a stellar Verbal score often compensates for a median Quant score, ultimately bridging the gap to that final interview call at Prabandh Shikhar.
                                    </p>
                                    <p className="mt-6">
                                        However, high-scoring in IPMAT is not about "knowing" English; it's about <strong>Management-Grade Precision</strong>. IPMAT Indore's VA is unique—it includes Para-Jumbles without options (TITA - Type In The Answer), which requires a deep understanding of logical structure. In this 1500-word guide, we deconstruct the "Opening-Closing" logic, reveal our vocab-acceleration techniques, and show you how to read business-style RCs at 350+ WPM with 90% accuracy. This is your technical blueprint for VA dominance.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Logic of PJs: Mastering the TITA Challenge</h2>
                                <section className="space-y-6">
                                    <p>
                                        Para-Jumbles (PJs) are the ultimate test of your understanding of <strong>Logical Flow</strong>. In IPMAT Indore, where options are absent, you cannot guess. You must find the "Mandatory Pairs" using these three structural anchors:
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                         <h4 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><PenTool className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" /> The ResultPrep "PJ-Protocol"</h4>
                                         <ul className="space-y-8">
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-white" /></div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-600"><strong className="text-slate-900 border-b border-orange-200">Noun-Pronoun Anchoring:</strong> If Sentence A mentions "Elon Musk" and Sentence B says "He", A ALWAYS comes before B. Look for these specific identifiers to lock in your pairs.</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-white" /></div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-600"><strong className="text-slate-900 border-b border-orange-200">Chronological Sequencing:</strong> Dates, time-periods, or step-by-step processes (Initial, Subsequently, Conclusively) dictate a fixed order that cannot be broken.</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-white" /></div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-600"><strong className="text-slate-900 border-b border-orange-200">Acronym Expansion:</strong> The full form of an organization (e.g., "World Trade Organization") always precedes the acronym ("WTO") in any logical paragraph.</p>
                                              </li>
                                          </ul>
                                     </div>
                                    <p>
                                        Once you find two sentences that MUST stay together, the puzzle of rearranging 5-6 sentences becomes significantly easier. Your goal is to find the "Anchor" sentence—the one that introduces the core idea without any dependency on previous context.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">Vocab Acceleration: The "Cluster-Map" Technique</h2>
                                <section className="space-y-6">
                                    <p>
                                        IPMAT doesn't just test if you know a word; it tests if you know its <strong>Subtle Nuance</strong>. This involves moving beyond simple memorization to "Cluster Mapping." 
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                         <div className="absolute top-0 right-0 p-8 opacity-20"><Languages className="w-32 h-32 text-blue-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                         <h4 className="text-2xl font-bold mb-8 text-blue-400 italic font-black uppercase tracking-widest decoration-blue-400/30 underline underline-offset-8">The "Contextual Drill" Method</h4>
                                          <p className="text-base md:text-lg text-slate-300 mb-8 leading-[1.6] italic font-light">"Don't just learn that 'Equivocal' means uncertain. Learn that an 'Equivocal response' in a board meeting is a sign of lack of preparation. Learn it in clusters: Equivocal, Ambiguous, Opaque, Vague."</p>
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm font-bold uppercase tracking-widest text-blue-300">
                                              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 shadow-inner hover:bg-white/10 transition-colors">ROOT: 'BEN' (Good) &rarr; <span className="text-blue-400">Benefactor, Benevolent, Benign</span></div>
                                              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 shadow-inner hover:bg-white/10 transition-colors">ROOT: 'MAL' (Bad) &rarr; <span className="text-red-400">Malice, Malevolent, Malign</span></div>
                                          </div>
                                     </div>
                                    <p>
                                        Spend 15 minutes daily on <strong>Etymology (Roots)</strong>. If you understand the DNA of a word, you can accurately guess the meaning of 1000+ words even if you've never encountered them in your reading list.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">Reading for Strategy: The Skim-Search Method</h2>
                                <section className="space-y-6">
                                    <p>
                                        Reading Comprehension (RC) in IPMAT is fundamentally different from CLAT. While CLAT is legalistic and argumentative, IPMAT is <strong>Analytical and Business-focused</strong>. You are reading the prose of IIM-bound thinkers.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                          <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                               <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                               <h4 className="text-xl md:text-2xl font-bold text-emerald-900 mb-6 italic uppercase tracking-tighter font-black decoration-emerald-200 underline underline-offset-8">The Structural Map</h4>
                                               <p className="text-base md:text-lg text-emerald-800 leading-[1.6] italic font-light">"Read the first and last paragraph fully. Skim the middle. Your goal is to identify the **Author's Intent**. Is the author advocating, investigating, or criticizing? This informs 80% of your answers."</p>
                                          </div>
                                          <div className="p-10 bg-orange-50 border border-orange-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                               <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                               <h4 className="text-xl md:text-2xl font-bold text-orange-900 mb-6 italic uppercase tracking-tighter font-black decoration-orange-200 underline underline-offset-8">Tone Identification</h4>
                                               <p className="text-base md:text-lg text-orange-800 leading-[1.6] italic font-light">Understanding the nuances between 'Caustic', 'Objective', and 'Didactic' is critical. Management exams reward the ability to detect bias in professional writing.</p>
                                          </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Your 30-Day Conditioning</h2>
                                <section className="space-y-6">
                                    <p>
                                        Verbal Ability is a <strong>Maturity Game</strong>. You cannot "cram" a language in a week. You build it by solving 2 RCs, 10 PJs, and 20 Vocab questions every single morning before you touch anything else. 
                                    </p>
                                    <p>
                                        Think of it as mental conditioning. By the time the exam arrives, you will be reading at high speed, recognizing logical traps instantly, and answering with the cold precision of a future board-member.
                                    </p>
                                    <p>
                                        Stay hungry, stay curious, and keep reading the world's best editorial content. Your NLU or IIM seat is just a few well-read paragraphs away. See you at the top!
                                    </p>
                                      <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                          <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                          <div className="relative z-10">
                                              <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                  <Rocket className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Verbal Edge"
                                              </h4>
                                              <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Language is the architect of your future career. Build it with professional precision. Analyze your verbal readiness today."</p>
                                              <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Analyze My Readiness <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share words</span>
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
