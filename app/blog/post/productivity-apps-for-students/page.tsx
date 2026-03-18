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
    Smartphone,
    Zap,
    Brain,
    Timer,
    Lock,
    Infinity,
    BarChart3,
    CheckCircle2,
    CloudLightning,
    Coffee,
    Search,
    Download,
    EyeOff,
    Focus,
    Layout,
    Rocket
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function ProductivityAppsBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 80) + 230);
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
                                The Digital Arsenal: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Top 5 Productivity Apps for Aspirants</span>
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
                                        The modern student lives in a state of perpetual paradox. Your smartphone is the greatest tool for learning ever invented, yet it is also the most potent machine for distraction ever engineered. In the high-pressure race for CLAT and IPMAT, the difference between a top-100 rank and a "did not qualify" often comes down to <strong>Focus Management</strong>. If you can stay in a "Deep Work" state for 4 hours while your competition is distracted by Instagram every 12 minutes, you have already won.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we don't believe in "Digital Detox" (which is often unrealistic during prep). Instead, we believe in <strong>Digital Intentionality</strong>. In this guide, we reveal the top 5 productivity apps that our toppers use to build a digital brain, automate their revision, and protect their focus. These aren't just toys; they are your specialized weapons in the digital age of competitive exams.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">The Science of "Flow State" & Why Apps Matter</h2>
                                <section className="space-y-6">
                                    <p>
                                        Scientific research shows that it takes an average of <strong>23 minutes</strong> to return to a state of deep focus after a single notification interruption. If you check your phone just thrice an hour, you are never truly studying. You are in a state of "Attention Residue."
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                         <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 flex items-center gap-4 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Smartphone className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" /> The ResultPrep App Philosophy</h4>
                                         <ul className="space-y-8">
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-orange-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light"><strong className="text-slate-900 border-b border-orange-200 uppercase tracking-widest text-xs block mb-2 font-black">Efficiency Pillar:</strong> <strong className="text-slate-900">Automation:</strong> If an app can remember a vocabulary word for you, don't use your biological brain for it.</p>
                                             </li>
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-blue-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light"><strong className="text-slate-900 border-b border-blue-200 uppercase tracking-widest text-xs block mb-2 font-black">Behavioral Design:</strong> <strong className="text-slate-900">Friction:</strong> Apps should make it HARD to be distracted and EASY to be productive.</p>
                                             </li>
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0 group-hover/item:scale-110 transition-transform"><CheckCircle2 className="w-5 h-5 text-emerald-600" /></div>
                                                 <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light"><strong className="text-slate-900 border-b border-emerald-200 uppercase tracking-widest text-xs block mb-2 font-black">Data Auditing:</strong> <strong className="text-slate-900">Metrics:</strong> You cannot improve what you do not measure. Use apps that track your study hours.</p>
                                             </li>
                                         </ul>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6">App 1: Forest / Focus Plant (Gamified Deep Work)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Forest is the "Gold Standard" for students who struggle with phone addiction. The premise is simple: You plant a seed and set a timer. If you leave the app to check WhatsApp or Instagram, your tree dies. 
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                         <div className="absolute top-0 right-0 p-8 opacity-20"><Smartphone className="w-32 h-32 text-emerald-400 group-hover:scale-110 transition-transform duration-700" /></div>
                                         <h4 className="text-2xl md:text-3xl font-bold mb-8 text-emerald-400 flex items-center gap-3 italic uppercase tracking-widest decoration-emerald-400/30 underline underline-offset-8">
                                             <Timer className="w-10 h-10" /> The "Forest" Long-Session Tactic
                                         </h4>
                                         <p className="text-base md:text-lg text-slate-300 mb-8 leading-[1.6] italic font-light">"Don't just set 25-minute Pomodoros. CLAT is a 120-minute exam. Use Forest to build your 'Focus Endurance' by setting 50-minute blocks, followed by 10-minute breaks. Gradually increase this to 90 minutes."</p>
                                         <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group/box">
                                             <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-600 to-emerald-400"></div>
                                             <p className="text-sm md:text-base text-white/90 font-black italic tracking-tight flex items-center gap-3">
                                                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                                 Peer Hack: Sync with friends to plant trees together. If one person leaves, everyone's trees die.
                                             </p>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6">App 2: Anki / Quizlet (Spaced Repetition Mastery)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Why do we forget 90% of what we read within 3 days? It's called the <strong>Ebbinghaus Forgetting Curve</strong>. Anki is a flashcard app that uses a sophisticated algorithm to show you a card exactly when you are about to forget it.
                                    </p>
                                     <div className="grid md:grid-cols-2 gap-8 mt-8">
                                         <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl md:text-2xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter decoration-emerald-200 underline underline-offset-8">The Anki Workflow</h4>
                                             <p className="text-base md:text-lg text-emerald-800 leading-[1.6] italic font-light">Create decks for <strong>Legal Maxims</strong>, <strong>GK Facts</strong>, and <strong>Vocabulary</strong>. Spend 15 minutes every morning on 'Reviews'. The app handles the scheduling; you just handle the learning.</p>
                                         </div>
                                         <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-4 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8">The Retention Payoff</h4>
                                             <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600">Standard Study: 20% retention / 1 mo. <br />Anki Study: 95% retention / 1 yr. <br />The numbers don't lie.</p>
                                         </div>
                                     </div>
                                    <p>
                                        Anki is tough to learn but impossible to beat. It is the single most powerful tool for the GK and Verbal Ability sections.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">App 3: Notion / Obsidian (Your Second Brain)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Competitive exams involve thousands of pages of notes. Paper is slow, unsearchable, and messy. Notion (or Obsidian for the tech-savvy) allows you to build a <strong>Central Knowledge Base</strong>. 
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] shadow-xl hover:shadow-2xl hover:bg-white transition-all duration-500 group">
                                         <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 flex items-center gap-4 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Layout className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" /> What to put in Notion?</h4>
                                         <ul className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-base md:text-lg mt-6">
                                             <li className="flex items-center gap-4 group/item"><div className="w-2 h-2 rounded-full bg-orange-400 group-hover/item:scale-150 transition-transform" /> <span className="text-slate-600 font-light italic">The "Mistake Log" database</span></li>
                                             <li className="flex items-center gap-4 group/item"><div className="w-2 h-2 rounded-full bg-orange-400 group-hover/item:scale-150 transition-transform" /> <span className="text-slate-600 font-light italic">Newspaper Editorial summaries</span></li>
                                             <li className="flex items-center gap-4 group/item"><div className="w-2 h-2 rounded-full bg-orange-400 group-hover/item:scale-150 transition-transform" /> <span className="text-slate-600 font-light italic">Legal Case Law timeline</span></li>
                                             <li className="flex items-center gap-4 group/item"><div className="w-2 h-2 rounded-full bg-orange-400 group-hover/item:scale-150 transition-transform" /> <span className="text-slate-600 font-light italic">Math Formula cheat-sheets</span></li>
                                         </ul>
                                     </div>
                                    <p>
                                        When you are 1 week away from CLAT, you shouldn't be flipping through 10 notebooks. You should hit `Cmd + P` in Notion and find exactly what you need in 2 seconds. That speed is what gives you mental peace.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6">App 4 & 5: The "Nuclear" Blockers (Cold Turkey & Freedom)</h2>
                                <section className="space-y-6">
                                    <p>
                                        Sometimes, willpower isn't enough. For those days, you need an app that takes the choice out of your hands. <strong>Cold Turkey</strong> (Windows/Mac) and <strong>Freedom</strong> (All devices) are OS-level blockers. 
                                    </p>
                                    <p>
                                        You can set "Locked Sessions" where your computer literally <strong>cannot open social media</strong> for 4 hours. No amount of restarting or force-quitting will help. It is the ultimate insurance policy for your productivity.
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-4 italic font-black tracking-tighter">
                                                 <Lock className="w-10 h-10 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "Stop Fighting Yourself"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-8 italic">"The most productive people aren't the ones with the most willpower. They are the ones who design their environment so they don't NEED willpower."</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/30 uppercase tracking-widest">Get Focused Now <ChevronRight className="w-4 h-4" /></Link>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Final Thoughts: The "Digital Servant"</h2>
                                <section className="space-y-6">
                                    <p>
                                        Technology should be your servant, not your master. Start by downloading just ONE of these apps today. Don't try to implement all five at once; that’s just another form of procrastination (called "Productivity Porn"). 
                                    </p>
                                    <p>
                                        Start with <strong>Forest</strong> for focus. Once you've mastered 2-hour blocks, add <strong>Anki</strong> for your GK. By the time you reach the exam, you will be a finely-tuned learning machine, backed by a digital brain that never forgets.
                                    </p>
                                    <p>
                                        Remember, the goal isn't to be a "Productivity Guru." The goal is to clear the exam and get that NLU/IIM seat. Use these apps to spend LESS time on your desk but with MORE intensity. Go get 'em!
                                    </p>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share setup</span>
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
