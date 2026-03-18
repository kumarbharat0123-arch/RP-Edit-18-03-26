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
    Newspaper as NewspaperIcon,
    PenTool,
    Search,
    Divide,
    Maximize2,
    CheckCircle2,
    Target,
    Zap,
    TrendingUp,
    Globe,
    Scale,
    Library,
    Compass,
    Rocket
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function BestNewspapersBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 70) + 200);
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
                                The High-Octane Fuel: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Best Newspapers for Competitive Exams</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    October 5, 2024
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
                                        Choosing the right newspaper is not just about staying updated. It is about shaping the way you think, how you analyze complex arguments, and how you approach reading-intensive exams like CLAT and IPMAT. In the current pattern, your newspaper is essentially your <strong>Daily Mock Test</strong>. Every editorial is a potential RC passage, and every news piece is a potential GK cluster.
                                    </p>
                                    <p className="mt-6">
                                        Most toppers are haunted by one question: "Should I read *The Hindu* or *The Indian Express*?" The honest answer is that both are excellent, but they serve different psychological needs. At ResultPrep, we've analyzed over 10 years of exam trends to bring you this 1500-word definitive guide. We break down the comparison, provide a "3-Pass" reading technique, and show you exactly what to ignore so you can finish your reading in under 45 minutes while retaining 90% of the information.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">The Battle of the Titans: Hindu vs. Express</h2>
                                <section className="space-y-6">
                                    <p>
                                        While both papers cover the same events, their <strong>DNA</strong> is different. Depending on where you stand in your preparation journey, one might be more beneficial than the other.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500 hover:bg-white hover:border-orange-200">
                                            <h4 className="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><Globe className="w-5 h-5" /> The Hindu: The Academic Choice</h4>
                                            <p className="text-base text-slate-500 leading-[1.6] italic mb-4 font-light">"Best for building high-level vocabulary and deep legal/constitutional understanding."</p>
                                            <ul className="space-y-2 text-base font-light">
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-orange-600" /> <span>Pristine, complex English (GRE/GMAT level).</span></li>
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-orange-600" /> <span>Deep analytical editorials on International Law.</span></li>
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-orange-600" /> <span>Strong focus on International Relations.</span></li>
                                            </ul>
                                        </div>
                                        <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500 hover:bg-white hover:border-blue-200">
                                            <h4 className="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><NewspaperIcon className="w-5 h-5" /> Indian Express: The Clarity Choice</h4>
                                            <p className="text-base text-slate-500 leading-[1.6] italic mb-4 font-light">"Best for understanding 'Why' something happened and connecting the dots."</p>
                                            <ul className="space-y-2 text-base font-light">
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-blue-600" /> <span>The 'Explained' section is the gold standard for GK.</span></li>
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-blue-600" /> <span>Balanced, data-driven views on the Economy.</span></li>
                                                <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-blue-600" /> <span>Superior layout for rapid skimming.</span></li>
                                            </ul>
                                        </div>
                                    </div>
                                     <p className="mt-12 text-base md:text-lg italic font-light text-slate-600 text-center leading-[1.6] border-y border-slate-100 py-8">
                                         <strong className="text-orange-600 uppercase tracking-widest text-xs block mb-2 font-black not-italic">ResultPrep Recommendation:</strong> 
                                         If your English is weak, start with Indian Express for 3 months. Once you score 20+ in Verbal mocks, switch to The Hindu for that extra 10% edge.
                                     </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">The "3-Pass" Reading Protocol</h2>
                                <section className="space-y-6">
                                    <p>
                                        Most students spend 2 hours on the newspaper and still remember nothing. You need to read with <strong>Intent</strong>. Use this structural method:
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><BookOpen className="w-32 h-32 text-orange-400" /></div>
                                        <h4 className="text-2xl font-bold mb-6 text-orange-400 italic uppercase tracking-widest font-black">Mastering the Editorial Vault</h4>
                                        <ul className="space-y-6">
                                            <li className="flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-orange-600/30">01</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">Structural Mapping:</strong> Read the first and last paragraph. What is the author's stance? Is the author advocating, investigating, or criticizing? Answer this in 5 seconds.</p>
                                            </li>
                                            <li className="flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-blue-600/30">02</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">Logical Hinges:</strong> Identify the 3 main arguments. Underline words like 'However', 'Moreover', and 'Nevertheless'. These are your logical hinges that bridge the arguments.</p>
                                            </li>
                                            <li className="flex gap-4">
                                                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-xs shadow-lg shadow-emerald-600/30">03</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6]"><strong className="text-white">Digital Capture:</strong> Write a 2-line summary in your Notion/Evernote. Record one new technical word. Your goal is to build a searchable "Digital Brain" for revision.</p>
                                            </li>
                                        </ul>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">Ruthless Omission: Saving 45 Minutes</h2>
                                <section className="space-y-6">
                                    <p>
                                        An average newspaper has 16-20 pages. You only need to read 4. To clear CLAT/IPMAT, you must be ruthlessly efficient with your time-budget. 
                                    </p>
                                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-xl transition-all duration-500">
                                        <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2 italic uppercase tracking-tighter font-black"><Divide className="w-5 h-5 text-orange-600" /> The "Ignore" List</h4>
                                        <ul className="grid md:grid-cols-2 gap-4 text-base md:text-lg mt-6 font-light text-slate-600 leading-[1.6]">
                                            <li className="flex items-center gap-3"><Circle className="w-2 h-2 text-slate-300 fill-slate-300" /> <span>Political Rallies / Partisan Mudslinging</span></li>
                                            <li className="flex items-center gap-3"><Circle className="w-2 h-2 text-slate-300 fill-slate-300" /> <span>Local Crime (Theft, Accidents, Spats)</span></li>
                                            <li className="flex items-center gap-3"><Circle className="w-2 h-2 text-slate-300 fill-slate-300" /> <span>Entertainment & Celebrity Gossip</span></li>
                                            <li className="flex items-center gap-3"><Circle className="w-2 h-2 text-slate-300 fill-slate-300" /> <span>Detailed Sports Stats (Scoreboards)</span></li>
                                            <li className="flex items-center gap-3"><Circle className="w-2 h-2 text-slate-300 fill-slate-300" /> <span>Matrimonial & Tender Advertisements</span></li>
                                        </ul>
                                    </div>
                                    <p>
                                        Focus your energy exclusively on: <strong>National Policy, International Relations, Economy/Finance, and The Editorial Page.</strong> This is where 100% of your exam value lies.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">Final thoughts: Consistency is Your Edge</h2>
                                <section className="space-y-6">
                                    <p>
                                        Reading the newspaper for 5 hours on a Sunday is useless. Reading it for 40 minutes every single morning is <strong>transformative</strong>. It is not just about the information; it is about the "Read-Reflex."
                                    </p>
                                    <p>
                                        By the time you sit for the actual exam, you should be so used to the language of high-tier editorials that the law-passages and economy-RCs feel like easy reading. You are building a "Management Brain" one morning at a time.
                                    </p>
                                    <p>
                                        Start tomorrow. Coffee in one hand, newspaper in the other. 40 minutes of pure, focused analytical reading. That is how the top rank is secured. See you at the finish line!
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                <Rocket className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Reading Edge"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Knowledge is a compound interest. Read a little every day, and watch your analytical capability explode. Analyze your reading habits today."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Analyze My Reading <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share source</span>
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
