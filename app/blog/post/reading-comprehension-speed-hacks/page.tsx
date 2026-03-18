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
    Brain,
    Rocket,
    CheckCircle2,
    Search,
    Divide,
    Maximize2,
    Gauge,
    Timer,
    History,
    Eye,
    Zap as ZapIcon,
    MousePointer2,
    BookOpen,
    Compass
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function RCSpeedHacksBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 120) + 350);
    const [comments] = useState(getRandomComments(10));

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
                                The Speed Matrix: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">RC Speed Hacks for CLAT & IPMAT</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 5, 2024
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
                                        Reading Comprehension (RC) is not a test of your English; it is a test of your <strong>Information Processing Speed</strong>. In an exam where you have to read 15,000+ words in 120 minutes while maintaining 90% accuracy, speed is your only currency. If you read at the average human speed of 150 WPM, you will fail to finish the paper. To get into a Top-3 NLU or IIM Indore, you must touch the 300-350 WPM mark without sacrificing comprehension.
                                    </p>
                                    <p className="mt-6">
                                        Speed-reading is not about "rushing"; it is about <strong>eliminating inefficient biological habits</strong>. At ResultPrep, we've developed a system that stops "Sub-Vocalisation," teaches saccadic eye-span expansion, and helps you identify the "Skeleton of a complex passage" in under 30 seconds. In this 1500-word deep-dive, we reveal the same techniques used by world record speed readers, adapted specifically for the intense, legally-dense environment of competitive exams. This is your technical manual for high-velocity visual reading.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Silent Barrier: Sub-Vocalisation</h2>
                                <section className="space-y-6">
                                    <p>
                                        The biggest hurdle to speed is the "voice in your head." Most readers 'say' every word internally as they read. This limits your reading speed to your <strong>speaking speed</strong> (~150 WPM). Your eyes, however, are capable of processing data at over 1000 WPM. To break the barrier, you must learn to see words as <strong>symbols</strong> rather than sounds.
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Brain className="w-32 h-32 text-orange-400" /></div>
                                        <h4 className="text-2xl font-bold mb-6 text-orange-400 italic">The "Symbolic" Hack:</h4>
                                         <ul className="space-y-8">
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-orange-600/30 group-hover:scale-110 transition-transform">1</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-orange-400">The Soft Gaze:</strong> Instead of focusing sharply on one word, look at a sentence as a whole. Try to capture 3-4 words in a single 'fixation'. This is called expanding your Saccadic span.</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform">2</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-blue-400">The Pacing Guide:</strong> Use a pen or finger as a 'pacer'. Move it across the line at a speed that feels slightly faster than you can 'read'. Your brain will naturally start grouping words to keep up.</p>
                                             </li>
                                             <li className="flex gap-6 group">
                                                 <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">3</div>
                                                 <p className="text-base md:text-lg text-slate-300 font-light leading-[1.6]"><strong className="text-white border-b border-emerald-400">The Humming Drill:</strong> While reading, try to hum or count 1-2-3-4 in your head. This occupies the speech-processing part of your brain, forcing your visual processing to take the lead.</p>
                                             </li>
                                         </ul>
                                    </div>
                                    <p>
                                        Think of your eyes like a camera. Average readers take 50 grainy photos per page. Speed readers take 5 high-resolution panoramic shots. The goal is to maximize the <strong>data per fixation</strong>.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">The 3-2-1 Speed Drill</h2>
                                <section className="space-y-6">
                                    <p>
                                        Biological habits require mechanical training. Every morning, practice the <strong>3-2-1 Drill</strong> with a newspaper editorial (preferably *The Hindu* or *The Guardian*).
                                    </p>
                                     <div className="grid md:grid-cols-3 gap-8">
                                         <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <h4 className="text-xl font-bold text-blue-900 mb-4 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8">Step 1: 3 Mins</h4>
                                             <p className="text-base md:text-lg text-blue-800 leading-[1.6] font-light italic">Read a passage normally for 3 minutes. Mark where you end.</p>
                                         </div>
                                         <div className="p-10 bg-orange-50 border border-orange-100 rounded-[2rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <h4 className="text-xl font-bold text-orange-900 mb-4 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8">Step 2: 2 Mins</h4>
                                             <p className="text-base md:text-lg text-orange-800 leading-[1.6] font-light italic">Try to read the EXACT same amount in 2 minutes. You will miss things. That's fine.</p>
                                         </div>
                                         <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <h4 className="text-xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter decoration-emerald-200 underline underline-offset-8">Step 3: 1 Min</h4>
                                             <p className="text-base md:text-lg text-emerald-800 leading-[1.6] font-light italic">Try to read it in 1 minute. Your brain is now in 'Overdrive'.</p>
                                         </div>
                                     </div>
                                    <p>
                                        After this 6-minute drill, when you return to normal reading, your 150 WPM will feel like slow motion, and you will naturally settle into a comfortable 250-300 WPM range.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">Structural Scanning & Filler Content</h2>
                                <section className="space-y-6">
                                    <p>
                                        Not all words are created equal. In a 500-word passage, only about 150 words contain the <strong>core logical argument</strong>. The rest is "Structural Filler" (examples, redundant adjectives, introductory phrases).
                                    </p>
                                     <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <h4 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2 italic uppercase tracking-tighter"><Rocket className="w-8 h-8 text-orange-600" /> The "Skip-Zones"</h4>
                                         <p className="text-base md:text-lg text-slate-900 mb-6 font-bold italic decoration-orange-400 underline underline-offset-8">Train your eyes to glide over:</p>
                                         <ul className="space-y-4">
                                             <li className="flex gap-4 group/item">
                                                 <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6] italic">Extensive lists of names or dates (unless a question specifically points to them).</p>
                                             </li>
                                             <li className="flex gap-4 group/item">
                                                 <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6] italic">Elaborate analogies or metaphors that only restate the previous sentence.</p>
                                             </li>
                                             <li className="flex gap-4 group/item">
                                                 <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-emerald-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6] italic">Prefacing phrases like "It is widely believed that..." or "In light of the fact that..."</p>
                                             </li>
                                         </ul>
                                     </div>
                                    <p>
                                        By ignoring filler, you are not just faster—you are more <strong>accurate</strong>, because you aren't distracted by extraneous data. You are seeing the "Architecture" of the author's logic.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 uppercase tracking-tighter italic">The "PARA-INDEX" Strategy</h2>
                                <section className="space-y-6">
                                    <p>
                                        The biggest speed drain in the actual exam is <strong>Regression</strong> (going back to the passage to check something). To prevent this, build a "Mental Index" as you read.
                                    </p>
                                     <div className="p-10 bg-orange-50 border border-orange-100 rounded-[2.5rem] border-dashed border-2 flex flex-col md:flex-row gap-8 items-center bg-white hover:shadow-2xl transition-all duration-500">
                                          <div className="shrink-0 bg-orange-600 p-8 rounded-3xl shadow-xl shadow-orange-600/20 font-black text-white text-sm uppercase leading-tight tracking-widest -rotate-2">Index<br/>System</div>
                                          <p className="text-base md:text-lg italic text-slate-600 font-light leading-[1.6]">"At the end of every paragraph, spend exactly 2 seconds summarizing its function. (e.g., P1: Intro/Problem, P2: Case Study, P3: Counter-argument, P4: Final verdict). This Index is your roadmap for solving questions."</p>
                                     </div>
                                    <p>
                                        When a question asks about the "Counter-argument", your brain immediately points you to P3. You won't waste 20 seconds searching the entire passage.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Your Eyes, Your Future</h2>
                                <section className="space-y-6">
                                    <p>
                                        Speed reading is a technical skill, much like typing or driving. It takes 21 days of uncomfortable practice before it becomes your new normal. You will feel like you're missing things. You will feel like your comprehension is dropping. <strong>Stick with it.</strong>
                                    </p>
                                    <p>
                                        The moment your brain stops 'saying' the words and starts 'seeing' the logic, you will have a superpower. While others are struggling to finish the English section, you will be done with 15 minutes to spare—minutes that you will use to perfect your Quant or Legal sections.
                                    </p>
                                    <p>
                                        Keep practicing, keep scanning, and NEVER look back once you've read a line. We'll see you at the leaderboard!
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Gauge className="w-8 h-8 text-orange-400 group-hover:rotate-12 transition-transform duration-500" /> "The Sonic Edge"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Information is moving fast. Your brain needs to move faster. Get a personalized reading diagnostic and double your speed in 14 days."</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Analyze My Reading <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share speed</span>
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
