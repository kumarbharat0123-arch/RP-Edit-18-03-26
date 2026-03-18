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
    Library,
    Compass,
    Scale,
    History,
    FileText,
    Target,
    BookOpenCheck,
    CheckCircle2,
    ShieldCheck,
    Globe,
    Landmark,
    Coins,
    BarChart3,
    GraduationCap,
    RefreshCcw,
    Trophy
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function StaticGKBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 120);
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
                                The Invisible Giant: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Does Static GK Still Matter?</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 30, 2024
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
                                        Ever since the Consortium of NLUs shifted CLAT to a passage-based comprehension model, a dangerous myth has taken root among aspirants: "Static General Knowledge is dead." The argument seems logical on the surface—if every question is based on a current events passage, why waste time memorizing the nuances of the 1919 Montagu-Chelmsford Reforms or the specific Articles of the Indian Constitution?
                                    </p>
                                    <p className="mt-6">
                                        However, at ResultPrep, we call Static GK the <strong>"Invisible Giant."</strong> It is the skeleton upon which the entire current affairs body is built. Without the skeleton, the body collapses into an unrecognizable mass of facts. In this deep-dive article, we will prove why Static GK is not just relevant but is actually the secret weapon of the top 1% of scorers in CLAT, IPMAT, and AILET. We will also introduce you to our "Hybrid Study Methodology" that turns boring history into a high-scoring strategy.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">The "Contextual Pull-Back" Phenomenon</h2>
                                <section className="space-y-6">
                                    <p>
                                        Modern exams don't ask about news in a vacuum. They test your ability to connect the "What" with the "Why." Every news story today has a static root. If you don't know the root, you are just guessing.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                         <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Landmark className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" /> Case Study: The Election Commission</h4>
                                         <div className="space-y-6">
                                             <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light">Imagine a passage about a recent Supreme Court judgment regarding the appointment of Election Commissioners. A student who only reads "Current Affairs" will know the names of the judges and the date of the judgment.</p>
                                             <p className="text-xl md:text-2xl font-black text-slate-900 italic decoration-orange-400 underline underline-offset-8">But the sub-questions will look like this:</p>
                                             <ul className="space-y-6">
                                                 <li className="flex gap-4 group/item">
                                                     <div className="w-1.5 h-1.5 rounded-full bg-orange-600 mt-2.5 shrink-0 group-hover/item:scale-150 transition-transform"></div>
                                                     <p className="text-base md:text-lg text-slate-500 font-light italic">Which Article of the Constitution gives the President the power to appoint ECs? <span className="text-orange-600 font-bold block">(Article 324)</span></p>
                                                 </li>
                                                 <li className="flex gap-4 group/item">
                                                     <div className="w-1.5 h-1.5 rounded-full bg-orange-600 mt-2.5 shrink-0 group-hover/item:scale-150 transition-transform"></div>
                                                     <p className="text-base md:text-lg text-slate-500 font-light italic">Which committee first recommended an independent selection mechanism? <span className="text-orange-600 font-bold block">(Dinesh Goswami Committee)</span></p>
                                                 </li>
                                                 <li className="flex gap-4 group/item">
                                                     <div className="w-1.5 h-1.5 rounded-full bg-orange-600 mt-2.5 shrink-0 group-hover/item:scale-150 transition-transform"></div>
                                                     <p className="text-base md:text-lg text-slate-500 font-light italic">What was the original composition of the EC before 1989? <span className="text-orange-600 font-bold block">(Single-member body)</span></p>
                                                 </li>
                                             </ul>
                                             <div className="mt-8 p-6 bg-slate-900 rounded-3xl shadow-2xl relative overflow-hidden group/box">
                                                 <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-orange-600 to-orange-400"></div>
                                                 <p className="text-lg md:text-xl text-white font-black italic tracking-tight relative z-10">Result: The current affairs reader gets 1/5 marks. The Static GK master gets 5/5.</p>
                                             </div>
                                         </div>
                                     </div>
                                    <p>
                                        This "Contextual Pull-Back" is everywhere. Economics passages about 'Inflation' require knowledge of the <strong>Monetary Policy Committee (MPC)</strong> structure. Legal passages about 'Sedition' require knowledge of <strong>Section 124A</strong> history.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6">The Trinity of High-Yield Static Pillars</h2>
                                <section className="space-y-6">
                                    <p>
                                        You cannot memorize everything. To hit 1500 words of value, we focus on the three pillars that consistently provide a 400% return on your time investment.
                                    </p>
                                    
                                    <div className="space-y-12 mt-8">
                                         {/* Pillar 1 */}
                                         <div className="flex flex-col md:flex-row gap-8 items-start group">
                                             <div className="w-20 h-20 bg-blue-600 rounded-3xl shrink-0 flex items-center justify-center text-white shadow-2xl shadow-blue-600/30 group-hover:scale-110 transition-all font-black text-3xl"><Scale className="w-10 h-10" /></div>
                                             <div>
                                                 <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 tracking-tighter uppercase italic decoration-blue-200 underline underline-offset-8">I. Indian Polity & Constitutional Law</h4>
                                                 <p className="text-base md:text-lg leading-[1.6] text-slate-600 font-light">This is the single most important subject for any law aspirant. You must know the <strong>Fundamental Rights (Part III)</strong>, <strong>DPSP (Part IV)</strong>, and the <strong>Powers of the Judiciary</strong> like the back of your hand. In CLAT, Polity isn't just a part of GK; it's the foundation of the Legal reasoning section too. If you understand the 'Writ Jurisdiction' (Article 32 and 226), you can solve legal passages twice as fast.</p>
                                             </div>
                                         </div>
 
                                         {/* Pillar 2 */}
                                         <div className="flex flex-col md:flex-row gap-8 items-start group">
                                             <div className="w-20 h-20 bg-orange-600 rounded-3xl shrink-0 flex items-center justify-center text-white shadow-2xl shadow-orange-600/30 group-hover:scale-110 transition-all font-black text-3xl"><History className="w-10 h-10" /></div>
                                             <div>
                                                 <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 tracking-tighter uppercase italic decoration-orange-200 underline underline-offset-8">II. Modern Indian History (1857 - 1947)</h4>
                                                 <p className="text-base md:text-lg leading-[1.6] text-slate-600 font-light">Why 1857? Because that’s when the legal and administrative structure of modern India began. Questions about the 'Charter Acts' or the 'Government of India Act 1935' appear because they are the 'Ancestors' of our current Constitution. Knowing the Salt Satyagraha or the Quit India Movement provides the "Emotional Intelligence" needed to answer Critical Reasoning questions about civil liberties.</p>
                                             </div>
                                         </div>
 
                                         {/* Pillar 3 */}
                                         <div className="flex flex-col md:flex-row gap-8 items-start group">
                                             <div className="w-20 h-20 bg-emerald-600 rounded-3xl shrink-0 flex items-center justify-center text-white shadow-2xl shadow-emerald-600/30 group-hover:scale-110 transition-all font-black text-3xl"><Coins className="w-10 h-10" /></div>
                                             <div>
                                                 <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 tracking-tighter uppercase italic decoration-emerald-200 underline underline-offset-8">III. Fundamental Economics</h4>
                                                 <p className="text-base md:text-lg leading-[1.6] text-slate-600 font-light">For IPMAT aspirants, this is gold. For CLAT, it’s a lifesaver. You don't need an MBA, but you must define <strong>GDP vs GNP</strong>, <strong>Fiscal Deficit</strong>, <strong>Repo Rate</strong>, and <strong>Balance of Payments</strong>. When the *Economic Survey* is released, it is written in this language. If you don't know the definitions, the data will mean nothing to you.</p>
                                             </div>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6">The "Reverse-Engineering" Methodology</h2>
                                <section className="space-y-6">
                                    <p>
                                        How do toppers study Static GK without getting bored? They don't read dusty textbooks for 5 hours a day. They <strong>Reverse Engineer the News</strong>. 
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                         <div className="absolute top-0 right-0 p-8 opacity-10"><RefreshCcw className="w-32 h-32 text-emerald-400" /></div>
                                         <h4 className="text-2xl font-bold mb-8 text-emerald-400 uppercase tracking-widest italic font-black">The ResultPrep Workflow:</h4>
                                         <ul className="space-y-8">
                                             <li className="flex gap-6 group">
                                                 <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 text-white font-black text-lg shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">1</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-emerald-400 uppercase tracking-widest text-xs block mb-2 font-black">Step 1: Daily Intake</strong> Read the front page of the newspaper. (e.g., News about 'G20 Summit').</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 text-white font-black text-lg shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">2</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-emerald-400 uppercase tracking-widest text-xs block mb-2 font-black">Step 2: Resource Cross-Reference</strong> Go to your Static GK notes. Find 'International Organizations'.</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 text-white font-black text-lg shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">3</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-emerald-400 uppercase tracking-widest text-xs block mb-2 font-black">Step 3: Deep-Dive Revision</strong> Revise the founding members, the previous summits, and the 'Troika' concept of G20.</p>
                                             </li>
                                             <li className="mt-12 p-8 bg-white/5 border border-white/10 rounded-[2.5rem] relative overflow-hidden group">
                                                 <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                 <p className="text-xl md:text-2xl text-emerald-400 font-black leading-[1.6] italic relative z-10">Outcome: You have now 'Cemented' the news with static fact. You will never forget either.</p>
                                             </li>
                                         </ul>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6">Geography & Environment: The Rising Stars</h2>
                                <section className="space-y-6">
                                    <p>
                                        In the last 3 years, the "Environment & Ecology" section has seen a massive surge in question frequency. This is driven by global news on Climate Change. Static knowledge of the <strong>Kyoto Protocol</strong>, <strong>Paris Agreement (COP21)</strong>, and <strong>Ramsar Sites</strong> is now non-negotiable.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                                         <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                                             <Globe className="w-14 h-14 text-emerald-600 mb-6 group-hover:scale-110 transition-transform" />
                                             <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter decoration-emerald-200 underline underline-offset-8">Static Maps</h4>
                                             <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">"Don't just read about the Ukraine-Russia conflict. Open a map and identify the Black Sea, the Sea of Azov, and the neighboring NATO countries. Map-based static knowledge is 2x more retentive than text-based knowledge."</p>
                                         </div>
                                         <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                                             <GraduationCap className="w-14 h-14 text-blue-600 mb-6 group-hover:scale-110 transition-transform" />
                                             <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8">Scientific Static</h4>
                                             <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">"Basic Physics and Biology related to Space Missions (e.g., Chandrayaan's LVM3 rocket mechanics) frequently appear as static sub-questions. Stay curious about the 'Science of things'."</p>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Final thoughts: The "Comfort of Confidence"</h2>
                                <section className="space-y-6">
                                    <p>
                                        Here is the ultimate truth about Static GK: It provides you with <strong>Mental Stability</strong>. Current affairs are unpredictable. The topics might be entirely from obscure international events you didn't cover. But Static GK—Polity, History, Economics—is a constant.
                                    </p>
                                    <p>
                                        When you walk into the exam hall knowing you have mastered the Indian Constitution and the Freedom Struggle, you carry a level of confidence that wards off panic. You know that even if the "News" is hard, your "Foundation" will pull you through.
                                    </p>
                                    <p>
                                        Start your Hybrid Study Plan today. Devote just <strong>1 hour every morning</strong> to a static pillar. By the time you reach the final month, you will be solving GK sections in under 7 minutes, leaving you massive breathing room for the time-consuming Logic and Math sections.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Trophy className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Solid Foundation"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"A house is only as strong as its foundation. Prepare not just for the questions you expect, but for the gaps you don't."</p>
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
