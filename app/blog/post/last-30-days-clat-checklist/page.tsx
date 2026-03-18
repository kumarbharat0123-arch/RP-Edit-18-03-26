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
    ListChecks,
    Target,
    Zap,
    AlertCircle,
    TrendingUp,
    CalendarDays,
    CheckCircle2,
    ShieldCheck,
    Fingerprint,
    BrainCircuit,
    Coffee,
    CloudLightning,
    Timer,
    Stethoscope,
    History as HistoryIcon
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function CLATChecklistBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100) + 300);
    const [comments] = useState(getRandomComments(8));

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
                                The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Last-30-Days CLAT Checklist</span>: From Prep to Peak Performance
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 10, 2024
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
                                        The final thirty days of CLAT or IPMAT preparation are often described as a psychological battlefield. You’ve spent months, perhaps even a year or more, devouring news from *The Hindu*, solving endless Logical Reasoning puzzles, and trying to decipher the nuances of Torts and Contracts. But as the countdown hits thirty, the rules of engagement shift. This is no longer merely about acquiring new information; it is about <strong>radical calibration</strong>—aligning your cognitive stamina, biological rhythm, and analytical speed to peak exactly when the clock starts ticking in the exam hall.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we have mentored thousands of students through this high-stakes final stretch. We’ve seen brilliant candidates burn out two weeks early and "average" students skyrocket into the top 100 ranks by following a disciplined, tactical taper. The final month isn't about working harder; it's about working with surgical precision. In this 1500-word deep-dive, we provide the definitive checklist to ensure you transition from a "student" to a "performer." This is the blueprint for the final 720 hours.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Phase 1: The Tactical Audit (Days 30-24)</h2>
                                <section className="space-y-6">
                                    <p>
                                        The first week of your final month must be diagnostic. Most students make the fatal error of doubling down on their weaknesses in a panic. While noble, this often leads to "Diminishing Returns." Instead, you must perform a <strong>Sectional SWOT Analysis</strong> to identify where you can gain the most 'Rank-Points' with the least effort.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Target className="w-32 h-32 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                        <h4 className="text-2xl md:text-3xl font-bold mb-8 text-orange-400 italic font-black uppercase tracking-widest decoration-orange-400/30 underline underline-offset-8">The "Leakage" Audit Protocol</h4>
                                        <ul className="space-y-8">
                                            <li className="flex gap-6 group/item">
                                                <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform">1</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-600 uppercase tracking-widest text-xs block mb-2 font-black">Efficiency Review:</strong> <strong className="text-white">The Time-Value Ratio:</strong> Review your last 5 mocks. For each section, calculate (Total Marks / Total Minutes). If your Legal section gives you 0.8 marks/min and Quant gives you 0.2 marks/min, your priority is obvious. Optimize the high-yield sections first.</p>
                                            </li>
                                            <li className="flex gap-6 group/item">
                                                <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-blue-600/20 group-hover/item:scale-110 transition-transform">2</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-blue-600 uppercase tracking-widest text-xs block mb-2 font-black">Velocity Gains:</strong> <strong className="text-white">Bucket C Identification:</strong> List topics where you are accurate but slow. These are "Low-Hanging Fruits." Improving your speed in a topic you already understand is 5x easier than learning something from scratch.</p>
                                            </li>
                                            <li className="flex gap-6 group/item">
                                                <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-emerald-600/20 group-hover/item:scale-110 transition-transform">3</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-emerald-600 uppercase tracking-widest text-xs block mb-2 font-black">Decision Locking:</strong> <strong className="text-white">Predictable Sequence:</strong> Finalize your Sectional Sequence. Once you decide whether to start with GK or English this week, NEVER change it again. Your brain needs the comfort of a predictable routine.</p>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">Phase 2: The "Hole-Plugging" Sprint (Days 23-17)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Week 2 is your last window for conceptual refinement. This is where you address your "Slightly Weak" areas—the topics where you consistently get 1-2 questions wrong. For CLAT aspirants, this usually means refining <strong>Critical Reasoning</strong> patterns—specifically Assumptions and Parallel Reasoning.
                                    </p>
                                    <div className="p-10 md:p-12 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-700">
                                         <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                         <BrainCircuit className="w-14 h-14 text-blue-600 mb-6 group-hover:scale-110 transition-transform" />
                                         <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-6 italic uppercase tracking-tighter font-black underline decoration-blue-200 underline-offset-8">The "Logic Re-Resolve" Protocol</h4>
                                          <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light">"Don't just read the explanation for a wrong answer. Take the same passage 48 hours later and try to justify the CORRECT answer to yourself as if you were the paper-setter. If you can't logically defend the Consortium's answer over your own, you haven't plugged the hole; you've just memorized a solution."</p>
                                    </div>
                                    <p>
                                        For <strong>Current Affairs</strong>, shift from "Reading New Content" to "Contextual Mapping." If you are reading about an international treaty, link it to the history of the countries involved, previous summits, and India's specific stance. CLAT rewards those who understand the <strong>Ecosystem of Knowledge</strong>, not those who know isolated trivia.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">Phase 3: Biological & Mental Rigor (Days 16-10)</h2>
                                <section className="space-y-6">
                                    <p className="text-base md:text-lg font-light leading-[1.6]">
                                        This is the most critical week for your body and mind. Many students study until 3:00 AM and wake up at 11:00 AM. This is <strong>academic suicide</strong>. The CLAT is held from 2:00 PM to 4:00 PM—the exact time when the human circadian rhythm often dips into an "afternoon slump."
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter font-black decoration-emerald-200 underline underline-offset-8"><Coffee className="w-10 h-10 text-emerald-600" /> 2 PM Peak Alertness</h4>
                                             <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Starting Today: Your brain must be at its <strong>maximum oxygenated state</strong> at 2:00 PM. Eat a high-protein, low-carb lunch at 12:30 PM. No screen usage from 1:15 PM onwards. Sit at your desk at 1:45 PM every single day to prime your focus.</p>
                                        </div>
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter font-black decoration-orange-200 underline underline-offset-8"><CloudLightning className="w-10 h-10 text-orange-600" /> Stamina Drills</h4>
                                             <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Solve 4 intensity-mocks this week. These aren't for score-validation; they are for <strong>Cognitive Stamina</strong>. Train yourself to read Page 28 of the paper with the same sharpness as Page 1. Fatigue is the silent rank-killer.</p>
                                        </div>
                                    </div>
                                    <p className="text-sm italic text-slate-500 text-center font-black uppercase tracking-widest flex items-center justify-center gap-3 mt-4"><Zap className="w-5 h-5 text-orange-600 animate-pulse" /> Pro Tip: Practice "Box Breathing" between section transitions to reset your focus.</p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The Final Taper (Days 9-1)</h2>
                                <section className="space-y-6">
                                    <p className="text-base md:text-lg font-light leading-[1.6]">
                                        In the final 9 days, we implement the <strong>"Consolidation Protocol."</strong> You stop looking at anything new. If a friend mentions a GK topic you haven't heard of, smile and ignore it. The anxiety of "Missing Out" is far more dangerous than actually missing a single 1-mark question.
                                    </p>
                                     <div className="p-10 md:p-12 bg-white border-2 border-dashed border-orange-200 rounded-[3rem] shadow-xl hover:shadow-2xl relative overflow-hidden group transition-all duration-500">
                                          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-orange-600/5 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                                           <p className="text-lg md:text-xl italic text-slate-600 font-light leading-[1.6] text-center max-w-xl mx-auto">"Reduce your study hours by 20% every day. By the final 48 hours, you should only be reading your <strong>Personalized Mistake Log</strong> and your 'First Principles' sheet. Your brain needs rest to process the 18,000+ words you will encounter on the exam day."</p>
                                     </div>
                                    <div className="grid md:grid-cols-3 gap-8 mt-12 mb-16">
                                        <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center group hover:bg-white hover:shadow-xl transition-all">
                                            <Timer className="w-10 h-10 text-orange-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                            <h5 className="font-black text-xs uppercase tracking-tighter mb-2 italic text-slate-900">Days 5-3</h5>
                                            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">Final Audit: Review every single logic-error from your last 10 mocks. Memorize the 'Why' of the mistake.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center group hover:bg-white hover:shadow-xl transition-all">
                                            <Stethoscope className="w-10 h-10 text-blue-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                            <h5 className="font-black text-xs uppercase tracking-tighter mb-2 italic text-slate-900">Day 2</h5>
                                            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">Logistics Day: Pack your bag. Print 3 copies of your admit card. No studying after sunset. Watch a light movie.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center group hover:bg-white hover:shadow-xl transition-all">
                                            <Zap className="w-10 h-10 text-emerald-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                                            <h5 className="font-black text-xs uppercase tracking-tighter mb-2 italic text-slate-900">Day 1</h5>
                                            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">Peak Reset: Mental visualization of a 'Perfect Exam Flow'. Hydrate. Sleep 8 full hours. You are ready.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">Final thoughts: The Shift from Student to Performer</h2>
                                <section className="space-y-6">
                                    <p className="text-base md:text-lg font-light leading-[1.6]">
                                        CLAT and IPMAT are not tests of IQ; they are tests of <strong>Resilience Under Reading Fatigue</strong>. On the exam day, you will face two or three passages that seem impossible to understand. <strong>This is a trap.</strong> The examiners are waiting to see if you panic and waste 5 minutes, or if you calmly skip to the easier questions first.
                                    </p>
                                    <p className="text-base md:text-lg font-light leading-[1.6]">
                                        You have trained for months. You have the logic, the reading speed, and the temperament. Trust your preparation. Trust your discipline. When you walk into that hall, remember: <strong>You don't have to be perfect; you just have to be better than everyone else in the room.</strong>
                                    </p>
                                    <p className="text-base md:text-lg font-light leading-[1.6]">
                                        Stay calm, stay aggressive on the questions you know, and trust your gut. We’ll see you at the gates of your dream NLU.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Target className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Winning Audit"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't leave your seat at a top NLU to chance. Get a personalized readiness audit from those who have already conquered the CLAT battlefield."</p>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share Goal</span>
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
