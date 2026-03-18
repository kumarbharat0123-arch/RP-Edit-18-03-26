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
    Zap,
    Target,
    Activity,
    Wind,
    ShieldCheck,
    Lock,
    Unlock,
    Ghost,
    History,
    Timer,
    CheckCircle2,
    Compass,
    Rocket,
    BarChart3
} from "lucide-react"
import Link from "next/link"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"

export default function ExamDayPsychologyBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(427);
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
                                The Quiet War: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Mastering Exam Day Psychology</span>
                            </h1>

                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 15, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    14 min read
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
                                        The battle of CLAT and IPMAT is not won in the library; it is won in the two hours you spend inside the examination hall. We have seen geniuses with 100% conceptual clarity fail because their hands shook during the first 10 minutes. Conversely, we have seen average students secure AIR 100 because they maintained a "Cold, Clinical Focus." This is the <strong>Psychological Edge</strong>.
                                    </p>
                                    <p className="mt-6">
                                        When you enter the hall, your Amygdala (the brain's fear center) is on high alert. It wants to protect you from the "threat" of a difficult paper. In this 1500-word guide, we deconstruct the "First 10 Minutes Panic," the "Decision Fatigue Wall," and the "Sunk Cost Fallacy" of difficult questions. At ResultPrep, we believe that if you can control your heart rate, you can control your rank. This is your mental armor for the exam day.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">The "First 10 Minutes" Panic</h2>
                                <section className="space-y-6">
                                    <p>
                                        You open the paper. You read the first passage. It's tough. You read the second. It's tougher. <strong>PANIC.</strong> This is the moment where 50% of aspirants lose the exam. They decide, "This is too hard, I'm going to fail."
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                         <div className="absolute top-0 right-0 p-8 opacity-20"><Wind className="w-32 h-32 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                         <h4 className="text-2xl md:text-3xl font-bold mb-8 text-orange-400 italic uppercase tracking-widest decoration-orange-400/30 underline underline-offset-8">The "Oxygen Hack":</h4>
                                          <ul className="space-y-8">
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform">1</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-400 uppercase tracking-widest text-xs block mb-2 font-black">Physiological Reset:</strong> <strong className="text-white">Box Breathing:</strong> 4 seconds inhale, 4 seconds hold, 4 seconds exhale, 4 seconds hold. Do this twice. This tells your brain you are NOT in danger.</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-blue-600/20 group-hover/item:scale-110 transition-transform">2</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-blue-400 uppercase tracking-widest text-xs block mb-2 font-black">Mental Reframing:</strong> <strong className="text-white">Relative Difficulty:</strong> Remind yourself—if it's hard for YOU, it's hard for the TOPPER. The cut-off will simply drop. Don't fight the paper; solve it.</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-emerald-600/20 group-hover/item:scale-110 transition-transform">3</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-emerald-400 uppercase tracking-widest text-xs block mb-2 font-black">Tactical Execution:</strong> <strong className="text-white">The 'Skip' Pivot:</strong> If Question 1 is a wall, look for a window. Skip to the next section immediately. Get some "Small Wins" (10 easy questions) to boost your dopamine.</p>
                                              </li>
                                          </ul>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6">The "Decision Fatigue" Wall (90-Minute Mark)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Human decision-making energy is a finite resource. By the 90-minute mark, you have made roughly 150 critical choices (Option A or B?). Your brain starts taking shortcuts. You start "guessing" because you're tired of analyzing. 
                                    </p>
                                     <div className="p-10 md:p-12 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                          <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                          <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-6 italic uppercase tracking-tighter font-black decoration-blue-200 underline underline-offset-8">The 'Micro-Refresh' Habit</h4>
                                          <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light">"Every 45 minutes, put your pen down for 30 seconds. Drink water. Look at the farthest corner of the room to refresh your eyes. This 'Reset' prevents the brain-fog that leads to silly mistakes in the final 30 minutes."</p>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6">The Sunk Cost Fallacy (The 5-Minute Trap)</h2>
                                <section className="space-y-6">
                                    <p>
                                        You’ve spent 2 minutes on a Logic Puzzle. You’re close, but not there. You think, "I've already spent 2 minutes, I can't leave it now!" You spend 3 more. You've now wasted 5 minutes on 1 mark. 
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] border-dashed border-2 flex flex-col md:flex-row gap-8 items-center bg-white shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                          <div className="shrink-0 bg-slate-900 p-8 rounded-3xl shadow-xl group-hover:scale-110 transition-transform"><Timer className="w-12 h-12 text-orange-400" /></div>
                                          <div>
                                             <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8">The "30-Second Rule"</h4>
                                             <p className="text-base md:text-lg text-slate-500 leading-[1.6] italic font-light">"If you read a question twice and don't know the first step to take, SKIP. It doesn't matter if it's from your 'Strong' subject. Respect the clock more than your ego. You can always come back in 'Round 2'."</p>
                                          </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">The 'Blank' Moment: Grounding Yourself</h2>
                                <section className="space-y-6">
                                    <p>
                                        What if your mind goes "Empty"? You look at a word like 'Vicarous Liability' and suddenly forget what it means. This is a <strong>High-Cortisol Flush</strong>. 
                                    </p>
                                    <p>
                                        Don't panic. Close your eyes. Count backwards from 10 to 1. This invokes the 'Pre-Frontal Cortex' (the logical brain) and suppresses the Amygdala. Open your eyes and read the <strong>next</strong> question. The memory of the previous one will return within 2-3 minutes once the cortisol levels dip.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: You have already won</h2>
                                <section className="space-y-6">
                                    <p>
                                        On exam day, remind yourself: "I have done the work. The mocks are over. The notes are done. Today is just the physical manifestation of that work." 
                                    </p>
                                    <p>
                                        Don't talk to friends before the exam. Don't discuss 'important topics' at the gate. Enter like a ghost—quiet, focused, and ready. You are not there to 'try'; you are there to 'execute'. 
                                    </p>
                                     <p>
                                         Take a deep breath. The chair is comfortable. The paper is just paper. You are the master of your mind. We’ll see you at the finish line. Go get it!
                                     </p>
                                                                      <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                          <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                          <div className="relative z-10">
                                              <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                  <Brain className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Psychological Edge"
                                              </h4>
                                              <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Join our specialized Mindset Mastery batch and learn how to maintain AIR-100 level focus under extreme exam pressure."</p>
                                              <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Master Your Mindset <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share zen</span>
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
