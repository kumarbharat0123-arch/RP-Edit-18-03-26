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
    Zap,
    Target,
    Activity,
    Calculator,
    Divide,
    Hash,
    Percent,
    TrendingUp,
    FileText,
    CheckCircle2,
    Lightbulb,
    Minimize2,
    Timer,
    Flame,
    Gauge,
    Layers,
    Binary,
    Rocket
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function IPMATQuantShortcutsBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 80) + 250);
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
                                Speed with Control: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">IPMAT Quantitative Aptitude Shortcuts</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 12, 2024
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
                                        If you look closely at IPMAT Indore or Rohtak toppers, one common theme stands out. It's not just their mathematical accuracy; it's their <strong>Speed with Control</strong>. The Quantitative Aptitude section of the Integrated Program in Management Aptitude Test is designed to test your ability to make quick decisions under pressure. Without smart shortcuts, even students who are mathematically strong struggle to complete the paper, often leaving 30-40% of the questions unattempted. This is the difference between a 'Qualified' and a 'Ranker'.
                                    </p>
                                    <p className="mt-6">
                                        The good news is that you don't need extraordinary mathematical ability. What you need is <strong>Efficiency</strong>. The right techniques can easily save 25 to 30 percent of your time, which directly translates into more attempts and a significantly better score. In this comprehensive 1500-word guide, we break down the high-velocity shortcuts used by the top 1% of rankers. From Vedic Math principles to the "Alligation" hacks, this is your technical toolkit for Quant dominance.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The Calculation Foundation: Vedic Math & Digital Roots</h2>
                                <section className="space-y-6">
                                    <p>
                                        Before you learn complex chapter-specific shortcuts, you must fix your "Arithmetic Base." Slow calculations are the silent killers of your IPMAT dream. Most students waste 20-30 seconds per question on simple multiplication or division.
                                    </p>
                                    <div className="p-12 bg-slate-100 border border-slate-200 rounded-[3rem] shadow-sm relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                        <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-orange-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                        <h4 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter font-black underline decoration-orange-200 underline-offset-8"><Zap className="w-6 h-6 text-orange-600" /> Vedic Speed Hack: Multiplication by 11</h4>
                                         <p className="text-base md:text-lg text-slate-600 mb-6 font-light leading-[1.6]">To multiply any 2-digit number by 11, simply add the two digits and place the sum in the middle. If the sum is greater than 9, carry over the 1.</p>
                                        <div className="grid grid-cols-2 gap-6 text-sm font-mono font-black tracking-widest text-orange-600">
                                            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">32 x 11 = 3 (3+2) 2 = 352</div>
                                            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">85 x 11 = 8 (8+5) 5 = 935</div>
                                        </div>
                                    </div>
                                    <p>
                                        Another powerful tool is the <strong>Digital Root (Digit Sum)</strong>. In long addition or multiplication questions, you don't always need to find the full answer. Find the digital root of the question and match it with the digital roots of the options. This can solve complex percentage or approximation questions in under 5 seconds—a massive advantage in the Short Answer section of IPMAT Indore.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">The Percentages & Fractions Mastery</h2>
                                <section className="space-y-6">
                                    <p>
                                        Percentages are the language of IPMAT. Profit & Loss, Simple & Compound Interest, and Data Interpretation all revolve around percentages. If you are still calculating `(14.28 / 100) * X`, you are burning precious seconds.
                                    </p>
                                    <div className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group hover:scale-[1.02] transition-transform duration-500">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Calculator className="w-32 h-32 text-blue-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                        <h4 className="text-2xl font-bold mb-8 text-blue-400 uppercase tracking-widest italic font-black">The "Fraction Cheat-Sheet"</h4>
                                        <table className="w-full text-sm font-light">
                                            <tbody>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors"><td className="py-4 font-bold text-blue-200">1/3 = 33.33%</td><td className="py-4 font-bold text-blue-200">1/4 = 25%</td><td className="py-4 font-bold text-blue-200">1/5 = 20%</td></tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors"><td className="py-4 font-bold text-blue-200">1/6 = 16.66%</td><td className="py-4 font-bold text-blue-200">1/7 = 14.28%</td><td className="py-4 font-bold text-blue-200">1/8 = 12.5%</td></tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors"><td className="py-4 font-bold text-blue-200">1/9 = 11.11%</td><td className="py-4 font-bold text-blue-200">1/11 = 9.09%</td><td className="py-4 font-bold text-blue-200">1/12 = 8.33%</td></tr>
                                            </tbody>
                                        </table>
                                         <div className="mt-10 p-6 bg-blue-600/10 border border-blue-400/20 rounded-2xl">
                                             <p className="text-base md:text-lg text-blue-300 italic font-light leading-[1.6]">Shortcut Insight: If an item is sold at a 12.5% profit, the Selling Price is simply <strong>(1 + 1/8) = 9/8</strong> of the Cost Price. Multiplication by a fraction is always faster than adding a percentage!</p>
                                         </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">The "Alligation" Method: The Ultimate Hybrid</h2>
                                <section className="space-y-6">
                                    <p>
                                        Alligation is not just a chapter; it’s a <strong>visualization tool</strong>. Most students use it for "Mixtures and Solutions," but a topper uses it for Weighted Averages, Profit/Loss, and even Simple Interest.
                                    </p>
                                    <p>
                                        <strong>The Logic:</strong> Whenever two quantities (A and B) are mixed to form a third quantity (C), the ratio of A:B can be found by mapping their differences from the mean (C). This eliminates the need for complex algebraic equations.
                                    </p>
                                    <div className="p-12 bg-emerald-50 border border-emerald-100 rounded-[3rem] flex flex-col items-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <div className="w-full max-w-sm flex justify-between items-center mb-6 font-black italic">
                                            <div className="p-5 bg-white rounded-2xl shadow-sm border border-emerald-200 text-emerald-900">Value A (10%)</div>
                                            <div className="p-5 bg-white rounded-2xl shadow-sm border border-emerald-200 text-emerald-900">Value B (20%)</div>
                                         </div>
                                         <div className="w-0.5 h-16 bg-emerald-200 relative"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-12 bg-emerald-600 rounded-xl text-white text-xs flex items-center justify-center font-black shadow-lg shadow-emerald-600/20">MEAN (15%)</div></div>
                                         <div className="w-full max-w-xs flex justify-between mt-6 text-[12px] font-black text-emerald-800 uppercase tracking-widest italic">
                                            <span>Difference B: 5</span>
                                            <span>Difference A: 5</span>
                                         </div>
                                          <p className="text-base md:text-lg text-emerald-700 mt-8 italic text-center font-light leading-[1.6] underline underline-offset-4 decoration-emerald-200">Result: The ratio of A to B is 5:5 or 1:1. You solved an Average question in 10 seconds!</p>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Algebra & Number System: The "Unit Digit" Hack</h2>
                                <section className="space-y-6">
                                    <p>
                                        In the Number System, questions like "What is the remainder when 7^345 is divided by 4?" are common. You don't need to be a math genius; you just need to understand <strong>Cyclicity</strong>.
                                    </p>
                                    <p>
                                        Every number's unit digit repeats in a cycle (e.g., Cycle of 2 is 2, 4, 8, 6). By matching the power with the cycle, you can identify the last digit of any large expression. Combined with <strong>Option Substitution</strong>, you can often reach the answer without even solving the full equation.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group duration-500">
                                            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Minimize2 className="w-6 h-6 text-orange-600" /></div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter font-black">Plugging In Values</h4>
                                             <p className="text-base md:text-lg text-slate-500 leading-relaxed font-light">If an equation has variables like X and Y, don't solve it. Assume X=1 or X=0 and check which option matches. If it works for 0, it works for everything. Save 60+ seconds per question.</p>
                                        </div>
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group duration-500">
                                            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Gauge className="w-6 h-6 text-blue-600" /></div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter font-black">Range Estimation</h4>
                                            <p className="text-base md:text-lg text-slate-500 leading-relaxed font-light">Don't calculate the exact root of 534. You know root 400 is 20 and root 625 is 25. The answer must be between 22 and 24. Often, only one option fits, making the calculation redundant.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">Data Interpretation: The Visual Leap</h2>
                                <section className="space-y-6">
                                    <p>
                                        IPMAT Data Interpretation is not about calculation; it’s about <strong>Observation and Elimination</strong>. Look at the graphs. Often, the trends (increasing, decreasing, or plateauing) tell you the answer without you needing to touch your rough sheet. 
                                    </p>
                                    <p>
                                        The "ResultPrep" rule for DI: <strong>Skip the complex sub-questions first.</strong> Every DI set has 5 questions—2 are easy, 2 are medium, and 1 is a "Time-Trap." Solve the 4 and leave the trap. Managing your "Ego" is just as important as managing your "Speed." If a question takes more than 1.5 minutes, kill it and move on.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase italic tracking-tighter font-black underline decoration-orange-200 underline-offset-8">Final thoughts: Build the Reflex</h2>
                                <section className="space-y-6">
                                    <p>
                                        Shortcuts are like double-edged swords. If you haven't practiced them enough, you will use them incorrectly under exam pressure and get negative marks. The goal is not just to know the shortcut, but to <strong>internalize</strong> it.
                                    </p>
                                    <p>
                                        <strong>The Rule of 50:</strong> Once you learn a shortcut, solve 50 questions using <strong>only</strong> that shortcut. This builds "Muscle Memory." By the time you sit for IPMAT Indore, your hand should automatically start drawing an Alligation cross the moment you see a weighted average question.
                                    </p>
                                    <p>
                                        Mastering Quant is about removing the friction between your brain and the paper. Use these shortcuts to clear the path, and focus your mental energy on the truly difficult questions that determine your rank. We are here to help you bridge that gap. Happy solving!
                                    </p>
                                     <div className="p-8 md:p-10 bg-slate-900 text-white rounded-[2rem] mt-12 flex flex-col md:flex-row items-center gap-8 md:gap-10 shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-0 right-0 p-6 opacity-10"><Rocket className="w-24 h-24 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-1000" /></div>
                                         <div className="shrink-0 font-black text-5xl md:text-6xl text-orange-600 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg shadow-orange-600/20">99<span className="text-2xl text-orange-400 font-serif">+</span></div>
                                         <div className="text-center md:text-left relative z-10">
                                             <h4 className="text-xl md:text-2xl font-serif mb-3 italic font-black tracking-tighter">"Speed is a Skill, not a Gift."</h4>
                                             <p className="text-slate-400 font-light leading-[1.6] mb-5 text-sm md:text-base italic max-w-lg">Join our elite IPMAT batch and master over 200+ proprietary shortcuts used by the top 1% of IIM aspirants.</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-7 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-xs font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Start Your Journey <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share tips</span>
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
