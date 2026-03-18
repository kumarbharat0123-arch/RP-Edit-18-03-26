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
    Puzzle,
    Zap,
    Table,
    Layers,
    Boxes,
    Eye,
    CheckCircle2,
    Trophy,
    RefreshCcw,
    Lightbulb,
    Search,
    DivideCircle,
    Workflow,
    Binoculars,
    Compass
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function LogicalPuzzlesBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 60) + 180);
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
                                Mastering Complex Puzzles: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">The 5-Minute Solution Framework</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 5, 2024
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
                                        Logical Reasoning is often called the "Equalizer" of competitive exams. While Quant rewards mathematical rigor and English rewards language exposure, Logical Reasoning rewards something more fundamental: how your mind processes unstructured data. In exams like IPMAT and CLAT, the "Puzzle Set" (Arrangements, Floor puzzles, or Complex groupings) is the most feared component. Why? Because it’s high-risk, high-reward. If you solve it, you get 5 marks in 5 minutes. If you misplace one variable, you lose 5 marks and 5 precious minutes.
                                    </p>
                                    <p className="mt-6">
                                        The secret to mastering these puzzles isn't a high IQ; it's <strong>Systematic Visualization</strong>. Most students approach a puzzle by reading the clues and trying to mental-map the positions. This is a recipe for disaster. Your short-term memory can only hold 7 items (plus or minus 2). A standard puzzle has 12 to 15 variables. You are effectively asking your brain to do the impossible. In this guide, we’ll move beyond brute force and teach you the "ResultPrep" framework for solving any NLU or IIM-level puzzle in under 5 minutes.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Tactical Reading: Clue Prioritization</h2>
                                <section className="space-y-6">
                                    <p>
                                        The first mistake happens in the first 30 seconds. Students read a puzzle from top to bottom and start drawing. Instead, you need to <strong>Scan for Anchors</strong>. In every high-level puzzle, there are three types of clues. Knowing which one to use first is 90% of the battle.
                                    </p>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 border border-slate-100"><CheckCircle2 className="w-6 h-6 text-emerald-600" /></div>
                                            <h4 className="font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Direct Anchors</h4>
                                            <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-black tracking-widest mb-3">Priority #1</p>
                                            <p className="text-base md:text-lg text-slate-600 italic font-light leading-[1.6]">"A sits at the extreme left end." This is a fixed point. Draw it immediately.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 border border-slate-100"><RefreshCcw className="w-6 h-6 text-blue-600" /></div>
                                            <h4 className="font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Linking Clues</h4>
                                            <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-black tracking-widest mb-3">Priority #2</p>
                                            <p className="text-base md:text-lg text-slate-600 italic font-light leading-[1.6]">"B is an immediate neighbor of A." These clues build the skeleton around your anchor.</p>
                                        </div>
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 border border-slate-100"><Search className="w-6 h-6 text-orange-600" /></div>
                                            <h4 className="font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Negative Clues</h4>
                                            <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-black tracking-widest mb-3">Priority #3</p>
                                            <p className="text-base md:text-lg text-slate-600 italic font-light leading-[1.6]">"C does not sit next to B." Use these only when the direct clues are exhausted.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">The Multi-Variable Matrix System</h2>
                                <section className="space-y-6">
                                    <p>
                                        For complex sets (e.g., 6 people, 6 different fruits, living on 6 floors), the standard "bracket" method fails. You need a <strong>Binary Matrix</strong>. A matrix allows you to cross-verify relationships simultaneously without overwhelming your working memory.
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Table className="w-32 h-32 text-blue-400" /></div>
                                        <h4 className="text-2xl font-bold mb-6 text-orange-400 italic uppercase tracking-widest font-black">
                                            <Compass className="w-8 h-8" /> The Logic Elimination Grid
                                        </h4>
                                        <p className="text-base md:text-lg text-slate-400 mb-10 leading-[1.6] font-light italic">Mark a "√" for a confirmed link and an "X" for every relationship that link eliminates. This turns a reasoning problem into a simple visual cleanup task.</p>
                                        <div className="space-y-8">
                                            <div className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-orange-600/30 group-hover:scale-110 transition-transform">1</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-600">Isolate the Pivot:</strong> Identify the variable mentioned most frequently. That is your primary row index. List it on the left.</p>
                                            </div>
                                            <div className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform">2</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300 italic tracking-wide">"If 'John' is in 'Logistics', X-out all other departments for John AND X-out John for all other departments. One checkmark clears 10 boxes!"</p>
                                            </div>
                                            <div className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">3</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300 tracking-wide">By the time you finish the last clue, 90% of the grid will be 'X'ed out, leaving the answers visible in plain sight.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">The "Thread Hack" for Circular Seating</h2>
                                <section className="space-y-6">
                                    <p>
                                        Circular puzzles are notorious for causing "Left-Right Confusion." As the circle rotates, 'Left' changes direction. This is a mental load your brain doesn't need during a 120-minute sprint.
                                    </p>
                                    <p>
                                        <strong>The Logic:</strong> Straighten the circle. Imagine cutting the circular table and laying it out as a straight thread on your rough sheet. 
                                    </p>
                                    <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 shrink-0 group-hover:scale-110 transition-transform">
                                            <Workflow className="w-12 h-12 text-emerald-600" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-emerald-900 mb-2 italic uppercase tracking-tighter font-black">Why Threading Wins Every Time</h4>
                                            <ul className="text-base md:text-lg text-emerald-800 space-y-3 font-light leading-[1.6]">
                                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div> Left is always LEFT. Right is always RIGHT. No rotation required.</li>
                                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div> Immediate neighbors are just the people in the adjacent cells.</li>
                                                <li className="flex items-center gap-2 font-black italic underline tracking-tight"><div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div> The person at the far left is the neighbor of the person at the far right.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">Critical Logic: The Negation Test</h2>
                                <section className="space-y-6">
                                    <p>
                                        Logical Reasoning isn't just about puzzles. The "Critical Reasoning" (CR) section of CLAT demands a different kind of brain muscle. You need to identify <strong>Implicit Assumptions</strong>.
                                    </p>
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-orange-200 transition-all duration-500 group">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-slate-100 group-hover:rotate-12 transition-all"><Lightbulb className="w-8 h-8 text-orange-600" /></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 mb-2 italic uppercase tracking-tighter font-black">The Atomic Negation Test</h4>
                                                <p className="text-base md:text-lg text-slate-500 font-light leading-[1.6] italic">Trying to find an assumption? Negate the option (add 'NOT'). If the negated version makes the entire argument logic collapse, that option is your foundation—the correct assumption.</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-500 group">
                                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-slate-100 group-hover:rotate-12 transition-all"><Binoculars className="w-8 h-8 text-blue-600" /></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 mb-2 italic uppercase tracking-tighter font-black">The Extreme Word Trap</h4>
                                                <p className="text-base md:text-lg text-slate-500 font-light leading-[1.6] italic">In CR conclusions, eliminate any option that uses absolute words like "Always", "Never", or "All". Real logic exists in the moderate middle. If an option is 100% certain, it's 99% wrong.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">Final Thoughts: The 2-Minute Bail-Out Rule</h2>
                                <section className="space-y-6">
                                    <p>
                                        In the actual exam, there is always one "Monster Puzzle." It is designed by the IIM/NLU setters to destroy your morale and steal your time. Identify it in 60 seconds.
                                    </p>
                                    <p>
                                        If you have spent 2 minutes and have placed fewer than 2 variables in your grid, <strong>ABANDON SHIP.</strong> Mark it for 'Review' and move to individual syllogisms. Emotional attachment to a puzzle is the leading cause of rejection in competitive exams.
                                    </p>
                                    <p>
                                        Master the logic, not the content. Puzzles are just containers for rules. Learn the rules, and the containers will open. Good luck!
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                <Boxes className="w-8 h-8 text-orange-400 group-hover:rotate-45 transition-transform duration-700" /> "The Puzzle Masterplan"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Reasoning is the art of seeing what is implied. A puzzle solved is a rank secured. Analyze your logic today."</p>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share puzzle</span>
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
