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
    Activity,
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
    Map,
    BarChart3,
    Scale,
    Timer,
    Medal,
    Trophy,
    GraduationCap,
    School,
    Building2,
    Briefcase
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function IPMATComparisonBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100) + 250);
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
                                The IIM Matrix: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Indore vs. Rohtak vs. JIPMAT</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 8, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    19 min read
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
                                        For a management aspirant, the "IIM Tag" is the ultimate academic goal. But unlike the CAT, which is a single exam for 20+ IIMs, the IPM (Integrated Programme in Management) world is fragmented. Each IIM has its own philosophy, its own exam pattern, and its own selection criteria. If you are aiming for IIM Indore, IIM Rohtak, or the JIPMAT colleges (Jammu and Bodhgaya), you aren't just giving three exams—you are entering three different <strong>Strategic Arenas</strong>.
                                    </p>
                                    <p className="mt-6">
                                        Applying to all of them is easy; getting into the one that fits your profile is the real challenge. At ResultPrep, we've analyzed thousands of selection trends to bring you this definitive 1500-word comparison. We break down the CAT-level rigor of Indore, the speed-obsession of Rohtak, and the balanced opportunity of JIPMAT. This is your survival guide to the IIM Matrix. Which campus is your future home? Let's find out.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">IIM Indore: The Logical Pioneer</h2>
                                <section className="space-y-6">
                                    <p>
                                        IIM Indore is the <strong>Gold Standard</strong>. They started the IPM revolution in 2011, and they remain the most difficult program to crack. Their exam, IPMAT Indore, is known for its "Quality over Quantity" approach.
                                    </p>                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                         <div className="absolute top-0 right-0 p-8 opacity-20"><Medal className="w-32 h-32 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                         <h4 className="text-2xl md:text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-200 italic font-black uppercase tracking-widest decoration-orange-400/30 underline underline-offset-8">Indore DNA:</h4>
                                         <ul className="space-y-8">
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform">1</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-400">The TITA Challenge:</strong> Type In The Answer questions (25% of the paper) have no options and carry negative marking if you guess. This tests your absolute conceptual clarity in Quant.</p>
                                             </li>
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-orange-400 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-400/20 group-hover/item:scale-110 transition-transform">2</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-400">CAT-Level Reasoning:</strong> While others focus on basic math, Indore expects proficiency in Higher Math concepts like Probability, Calculus-basics, and Set Theory.</p>
                                             </li>
                                             <li className="flex gap-6 group/item">
                                                 <div className="w-10 h-10 rounded-2xl bg-slate-700 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-slate-700/20 group-hover/item:scale-110 transition-transform">3</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-slate-700">The Social Science Bias:</strong> The first three years at Indore are academically balanced between Math, Economics, and Humanities (Philosophy, Sociology), grooming you into a holistic thinker.</p>
                                             </li>
                                         </ul>
                                     </div>
                                    <p>
                                        Placement statistics at IIM Indore are the strongest among all IPM programs, with top-tier consultants (MBB) and investment banks recruiting directly from the IPM batch alongside the PGP (CAT entry) students.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">IIM Rohtak: The Speed Paradox</h2>
                                <section className="space-y-6">
                                    <p>
                                        If Indore is a game of Chess, IIM Rohtak is a 100-meter <strong>Sprint</strong>. Their exam pattern is designed to see how you perform under extreme time pressure with a focus on logical breadth.
                                    </p>                                     <div className="p-10 md:p-12 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                          <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                          <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-6 italic uppercase tracking-tighter font-black decoration-blue-200 underline underline-offset-8">The 'Race' Dynamics</h4>
                                          <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light">"120 questions, 120 minutes. Zero room for deep thinking. Rohtak includes a dedicated Logical Reasoning section, making it accessible for Humanities and Commerce students who aren't Quant specialists but are rapid thinkers."</p>
                                     </div>
                                    <p>
                                         Rohtak also has a unique selection policy—they give significant weightage to <strong>Academic Diversity</strong>. Candidates from Non-Science backgrounds and Female candidates often find a slightly smoother path to the shortlisting stage compared to Indore's purely score-driven system.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">JIPMAT: The Rising ROI Path</h2>
                                <section className="space-y-6">
                                    <p>
                                        The JIPMAT (Joint Integrated Programme in Management Admission Test) is the pathway to IIM Jammu and IIM Bodhgaya. Think of it as the <strong>Equity Play</strong>—you are investing in IIMs that are rapidly climbing the rankings.
                                    </p>                                    <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:border-emerald-200 group">
                                         <div className="shrink-0 bg-emerald-600 p-8 rounded-3xl shadow-xl shadow-emerald-600/30 group-hover:scale-110 transition-transform"><Scale className="w-12 h-12 text-white" /></div>
                                         <div>
                                            <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 uppercase tracking-tighter italic font-black decoration-emerald-200 underline underline-offset-8">The ROI Thesis:</h4>
                                            <p className="text-base md:text-lg text-slate-500 leading-[1.6] italic font-light">"Jammu and Bodhgaya have established state-of-the-art permanent campuses. Their placement averages have jumped 20% year-on-year. For students who want an IIM brand with a slightly less punishing entrance (No TITA, no Higher Math), JIPMAT is the ideal target."</p>
                                         </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Strategic Selection Formula</h2>
                                <section className="space-y-8">
                                    <p>
                                        Based on your profile, where should your secondary focus be? Use the <strong>ResultPrep Quadrant</strong> to allocate your prep hours:
                                    </p>                                    <div className="grid md:grid-cols-2 gap-8">
                                         <div className="p-10 bg-orange-50 border border-orange-100 rounded-[2.5rem] group hover:shadow-2xl transition-all hover:bg-white duration-500">
                                             <h4 className="text-xl md:text-2xl font-bold text-orange-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Building2 className="w-8 h-8" /> The Strategist</h4>
                                             <p className="text-xl md:text-2xl text-orange-800 leading-[1.6] font-light italic mb-6">Primary Target: <strong className="font-extrabold border-b border-orange-400">IIM Indore</strong></p>
                                             <p className="text-base md:text-lg text-orange-700 font-light leading-[1.6]">You enjoy conceptual depth over speed. You prefer 5 hard questions over 50 easy ones. Your prep must prioritize Higher Math and TITA precision.</p>
                                         </div>
                                         <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] group hover:shadow-2xl transition-all hover:bg-white duration-500">
                                             <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8"><Timer className="w-8 h-8" /> The Sprinter</h4>
                                             <p className="text-xl md:text-2xl text-blue-800 leading-[1.6] font-light italic mb-6">Primary Target: <strong className="font-extrabold border-b border-blue-400">IIM Rohtak</strong></p>
                                             <p className="text-base md:text-lg text-blue-700 font-light leading-[1.6]">You have high reading speed and quick reflex reasoning. You thrive in high-pressure clock environments. Your prep must prioritize LR and English speed-drills.</p>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Diversify Your Options</h2>
                                <section className="space-y-6">
                                    <p>
                                        The biggest error aspirants make is <strong>Under-applying</strong>. Indore is the dream, but Rohtak, Jammu, and Bodhgaya are stellar launchpads for a corporate career. 
                                    </p>
                                    <p>
                                        Don't just prepare for an exam; prepare for a <strong>Management Journey</strong>. The rigor you put into IPMAT preparation today is exactly what will help you survive the first year of MBA. 
                                    </p>
                                    <p>
                                        Analyze the curriculum, look at the placement reports, but most importantly—build the capability to clear any hurdle. See you on campus!
                                    </p>                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Trophy className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The IIM Vault"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Your destiny is a matter of choice, not chance. Choose the right IIM path today. Talk to our experts to decide your campus."</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-base font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Talk to a Mentor <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share comparison</span>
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
