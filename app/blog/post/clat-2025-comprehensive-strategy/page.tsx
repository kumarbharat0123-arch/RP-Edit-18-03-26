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
    Target,
    Zap,
    BookOpen,
    Scale,
    TrendingUp,
    CheckCircle2,
    Library,
    ArrowRight,
    Search,
    Brain,
    ShieldCheck,
    Compass,
    Rocket,
    BarChart3,
    Award
} from "lucide-react"
import Link from "next/link"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"

export default function CLAT2025StrategyBlogPage() {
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
                                The Master Blueprint: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">CLAT 2025 Comprehensive Strategy</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 15, 2024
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
                                        The Common Law Admission Test (CLAT) has undergone a radical transformation in the last few years. It has transitioned from a test of rote memorization and legal "knowledge" to a brutal test of <strong>speed, comprehension, and cognitive endurance</strong>. As we approach CLAT 2025, the stakes are higher than ever. With thousands of students vying for a few hundred seats at top NLUs like NLSIU Bangalore or NALSAR Hyderabad, a "standard" preparation strategy is no longer enough to guarantee success.
                                    </p>
                                    <p className="mt-6">
                                        You don't just need to study hard; you need to study <strong>asymmetrically</strong>. You need to identify the hidden levers that provide the maximum return on your effort. In this definitive 1500-word blueprint, we deconstruct every section of the CLAT paper, providing you with a Month-by-Month roadmap and the specialized "ResultPrep" techniques that turn average aspirants into top-rankers. This is not just a study plan; it is your technical manual for success in the most competitive law entrance exam in the world.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The "Reading-First" Philosophy: Mastering the Verbal Core</h2>
                                <section className="space-y-6">
                                    <p>
                                        Modern CLAT is essentially 120 minutes of reading disguised as different subjects. Whether it’s Logical Reasoning or Legal Aptitude, you are reading passages. Therefore, your <strong>Reading Speed (WPM - Words Per Minute)</strong> and <strong>Retention Rate</strong> are the most critical variables in your preparation.
                                    </p>
                                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all duration-500">
                                        <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2 italic uppercase tracking-tighter font-black"><BookOpen className="w-6 h-6 text-orange-600" /> The Verbal Drill Protocol</h4>
                                        <ul className="space-y-6 text-base md:text-lg font-light leading-[1.6]">
                                            <li className="flex gap-4 group">
                                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-orange-600" /></div>
                                                <span><strong className="text-slate-900 border-b border-orange-200">Diverse Reading:</strong> Spend 45 minutes daily reading editorials from *The Hindu*, *The Guardian*, and even *The New Yorker*. The goal is exposure to different writing styles and complex sentence structures.</span>
                                            </li>
                                            <li className="flex gap-4 group">
                                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-orange-600" /></div>
                                                <span><strong className="text-slate-900 border-b border-orange-200">Structural Skimming:</strong> Practice identifying the 'Main Conclusion' of a 500-word passage in under 60 seconds. If you can't find the conclusion, you haven't understood the passage.</span>
                                            </li>
                                            <li className="flex gap-4 group">
                                                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform"><CheckCircle2 className="w-4 h-4 text-orange-600" /></div>
                                                <span><strong className="text-slate-900 border-b border-orange-200">Vocabulary in Context:</strong> Don't memorize word lists. Learn how words like 'ubiquitous' or 'ephemeral' change meaning depending on the author's tone and intent.</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <p>
                                        Remember, the English section isn't just about answering 28-32 questions. It's about building the <strong>Stamina</strong> required to read the next 90 minutes of the paper. If you finish English feeling mentally drained, your performance in Logical and Legal will plummet.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">Legal Reasoning: From Knowledge to Interpretation</h2>
                                <section className="space-y-6">
                                    <p>
                                        The most common mistake CLAT aspirants make is trying to study like law students. You don't need to know the 'Judicial Precedents' of 1970; you need to know how to <strong>Apply a Principle to a Fact</strong>. This is a skill of logic, not memory.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                            <Scale className="w-12 h-12 text-blue-600 mb-6 opacity-20 group-hover:opacity-100 transition-opacity" />
                                            <h4 className="text-lg font-bold text-blue-900 mb-2 italic uppercase tracking-tighter font-black">The Principle-Fact Loop</h4>
                                            <p className="text-base md:text-lg text-blue-800 leading-[1.6] font-light italic">"The Principle is your Bible. Even if it says 'Killing someone is legal if it’s raining,' you must apply that logic. Don't let your outside knowledge of 'Real Law' interfere with the 'Exam Law'."</p>
                                        </div>
                                        <div className="p-10 bg-orange-50 border border-orange-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                            <Library className="w-12 h-12 text-orange-600 mb-6 opacity-20 group-hover:opacity-100 transition-opacity" />
                                            <h4 className="text-lg font-bold text-orange-900 mb-2 italic uppercase tracking-tighter font-black">High-Yield Topics</h4>
                                            <p className="text-base md:text-lg text-orange-800 leading-[1.6] font-light">Focus 80% of your energy on <strong>Torts, Contracts, Crimes, and Constitutional Law</strong>. In 2025, expect a surge in passages related to Data Privacy, Intellectual Property, and Environmental Law.</p>
                                        </div>
                                    </div>
                                    <p>
                                        <strong>The Technique:</strong> When reading a legal passage, underline the "Conditions" in the principle. (e.g., 'If X happens AND Y happens...'). Most traps in CLAT are set by fulfilling one condition but failing the other. We call this the <strong>"Logic Gate"</strong> approach.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">General Knowledge: The Pillar of Stability</h2>
                                <section className="space-y-6">
                                    <p>
                                        GK is the only section where you can score 30+ marks in under 10 minutes. This "Time-to-Mark" ratio makes it the most significant rank-booster in CLAT. It is the only place where you can buy time for the rest of the paper.
                                    </p>
                                    <div className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Brain className="w-32 h-32 text-orange-400" /></div>
                                        <h4 className="text-2xl font-bold mb-8 text-orange-400 italic uppercase tracking-widest font-black">The "Background Research" Strategy</h4>
                                        <ul className="space-y-8">
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-orange-600/30 group-hover:scale-110 transition-transform">1</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white border-b border-orange-600">The "Root" Factor:</strong> Don't just read about the G20 Summit. Read about the Bretton Woods Conference (the 'why' behind international organizations). Historical context is the best memory aid.</p>
                                            </li>
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-orange-600/30 group-hover:scale-110 transition-transform">2</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white border-b border-orange-600">The Spiral Notes Method:</strong> Rely on structured materials rather than isolated news bites. Use our monthly "GK Master-Sets" which connect yesterday's news to tomorrow's potential questions.</p>
                                            </li>
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs uppercase shadow-lg shadow-orange-600/30 group-hover:scale-110 transition-transform">3</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white border-b border-orange-600">Static-Current Hybrid:</strong> 60% of CLAT GK sub-questions are 'Static' facts related to the 'Current' event. Know your History and Polity roots specifically for the topics in the news.</p>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">Quantitative Techniques: The 15 Marks that Matter</h2>
                                <section className="space-y-6">
                                    <p>
                                        Many law aspirants are "Math-Phobic" and choose to skip this section entirely. This is a <strong>top-tier strategy for failure</strong>. With the cut-offs for top NLUs hovering around 90-100 marks, you cannot afford to throw away 15 marks of pure logic.
                                    </p>
                                    <p>
                                        The good news? CLAT math is Grade 10 level. It’s not about Calculus; it’s about <strong>Arithmetic and Data Interpretation</strong>. Master Percentages, Ratios, and Averages. If you can solve a pie-chart fast, you have a 10-mark advantage over someone who skipped the section.
                                    </p>
                                    <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] border-dashed border-2 flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <Zap className="w-12 h-12 text-orange-600 mb-6 group-hover:scale-125 transition-transform" />
                                         <p className="text-base md:text-lg text-slate-500 max-w-lg font-light leading-[1.6] italic">"The math section in CLAT is essentially another reading section with numbers. Spend 30 minutes daily on 'Mental Math' drills. If you can calculate 15% of 850 in your head, you've already won the game of time management."</p>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The "Month-by-Month" Readiness Roadmap</h2>
                                <div className="space-y-10 mt-12 mb-16">
                                    <div className="flex gap-8 items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0 text-white font-black shadow-xl group-hover:rotate-6 transition-transform">01</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Months 1-3: The Foundation Phase</h4>
                                             <p className="text-base md:text-lg leading-[1.6] font-light">Build your reading stamina. Complete the core legal syllabus. Start your daily newspaper habit. Don't worry about mock scores yet; worry about 'Concept Clarity' and the habit of daily reasoning.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-8 items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 text-white font-black shadow-xl group-hover:rotate-6 transition-transform">02</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Months 4-6: The Refinement Phase</h4>
                                             <p className="text-base md:text-lg leading-[1.6] font-light">Start giving bi-weekly mocks. Analyze your 'Mistake Log' (our proprietary tool). Focus on 'Sectional Management'—learning which sections to solve first to maximize YOUR unique strengths.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-8 items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 text-white font-black shadow-xl group-hover:rotate-6 transition-transform">03</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Final 30 Days: The Simulation Phase</h4>
                                             <p className="text-base md:text-lg leading-[1.6] font-light">Full-length mocks every 2 days. Biological clock conditioning (study from 2 PM to 4 PM). Mental resilience training. We provide a full 30-day checklist for this critical window!</p>
                                        </div>
                                    </div>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">Final thoughts: Why Resilience wins over Intelligence</h2>
                                <section className="space-y-6">
                                    <p>
                                        CLAT is a marathon, not a sprint. You will have days where your mock scores crash. You will have days where you feel you haven't memorized enough. <strong>This is normal.</strong> The students who make it to NLSIU are not the ones who never failed; they are the ones who never stopped after a failure.
                                    </p>
                                    <p>
                                        Your mindset should be simple: <strong>One day at a time. One passage at a time.</strong> If you follow this comprehensive strategy, you aren't just preparing for an exam; you are preparing for a career in law. The discipline you build now will be your greatest asset in courtrooms and corporate boardrooms 10 years later. 
                                    </p>
                                    <p>
                                        Stay hungry, stay focused, and trust the process. We’ll see you at the Orientation Day of your dream NLU.
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-4 italic font-black tracking-tighter">
                                                 <Target className="w-8 h-8 text-orange-400 group-hover:scale-110 transition-transform duration-500" /> "The Strategy Blueprint"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't leave your seat at a top NLU to chance. Get a personalized roadmap from those who have already cracked the code of CLAT 2025."</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Develop My Strategy <ChevronRight className="w-4 h-4" /></Link>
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
