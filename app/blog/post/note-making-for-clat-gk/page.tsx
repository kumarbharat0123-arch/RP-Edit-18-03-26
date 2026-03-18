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
    PenTool,
    BookOpen,
    Zap,
    Target,
    Activity,
    Brain,
    Rocket,
    CheckCircle2,
    Target as TargetIcon,
    History,
    Search,
    Layout,
    Library,
    StickyNote,
    Layers,
    Share,
    MousePointer2,
    Database
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function NoteMakingGKBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 70) + 200);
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
                                The Digital Brain: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Advanced Note-Making for CLAT GK</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 12, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    15 min read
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
                                        The biggest trap in CLAT or IPMAT preparation is the "500-Page Notebook." Most students spend hours mindlessly copying headlines from the newspaper into a diary, only to realize in November that they can't find anything they've written. GK notes should not be a "Storehouse" of info; they should be a <strong>Dynamic Search Engine</strong> for your brain.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we teach a "Layered Note System" that turns every current affair into a 3D mental map. In this 1500-word guide, we deconstruct the difference between Passive and Active note-making, reveal the Zettelkasten method for linking legal concepts, and show you why digital infrastructure is the secret weapon of the modern AIR 1. Stop writing to record; start writing to connect.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic">The Architecture of a "Second Brain"</h2>
                                <section className="space-y-6">
                                    <p>
                                        When a new issue hits the headlines (e.g., The 'Electoral Bonds' Judgment), don't just write "EB is unconstitutional." That is a 1st-level note. To be in the top 1%, you must build a <strong>4-Layer Architecture</strong> for every entry:
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                         <div className="absolute top-0 right-0 p-8 opacity-20"><Layers className="w-32 h-32 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                         <h4 className="text-2xl md:text-3xl font-bold mb-8 text-orange-400 italic font-black uppercase tracking-widest decoration-orange-400/30 underline underline-offset-8"> The Master Structural Template:</h4>
                                          <ul className="space-y-8">
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20 group-hover/item:scale-110 transition-transform">L1</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-400 uppercase tracking-widest text-xs block mb-2 font-black">Raw Snapshot:</strong> <strong className="text-white">The Event Data:</strong> The raw facts. Who, What, When, Where. (e.g., SC struck down EB on Feb 15, 2024, citing Article 19(1)(a)).</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-blue-600/20 group-hover/item:scale-110 transition-transform">L2</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-blue-400 uppercase tracking-widest text-xs block mb-2 font-black">Constitutional Origins:</strong> <strong className="text-white">The Legal Genesis:</strong> The root cause. Which law was challenged? Which section? Is there a previous judgment (e.g., ADR vs Union of India)?</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-emerald-600/20 group-hover/item:scale-110 transition-transform">L3</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-emerald-400 uppercase tracking-widest text-xs block mb-2 font-black">Societal Resonance:</strong> <strong className="text-white">The Ripple Effect:</strong> Why does it matter to the common man? How does it affect political funding or freedom of speech?</p>
                                              </li>
                                              <li className="flex gap-6 group/item">
                                                  <div className="w-10 h-10 rounded-2xl bg-slate-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-slate-600/20 group-hover/item:scale-110 transition-transform">L4</div>
                                                  <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-slate-600 uppercase tracking-widest text-xs block mb-2 font-black">Inter-connected logic:</strong> <strong className="text-white">The Lateral Link:</strong> Connect this to other topics. (e.g., How does this relate to the 'Right to Privacy' or 'Free and Fair Elections' doctrine?)</p>
                                              </li>
                                          </ul>
                                     </div>
                                    <p>
                                        This system ensures that you aren't just memorizing; you are <strong>synthesizing</strong>. In the actual CLAT paper, where GK passages are often long and analytical, this synthesis will give you a 30-second lead per question.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic">Digital Superiority: Tagging over Indexing</h2>
                                <section className="space-y-6">
                                    <p>
                                        In 2024, a physical notebook is a liability for GK. You cannot "search" a physical notebook for a keyword during a panic-filled revision session. Digital tools like <strong>Notion, Evernote, or OneNote</strong> allow for the "Tagging" system.
                                    </p>
                                     <div className="grid md:grid-cols-2 gap-8 mt-8">
                                          <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:shadow-2xl hover:bg-white transition-all duration-500">
                                              <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform"><Database className="w-7 h-7" /></div>
                                              <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8">The Power of "Multi-Tagging"</h4>
                                              <p className="text-base md:text-lg text-slate-500 leading-[1.6] italic font-light">"Tag a note with #G20 #Diplomacy #ClimateChange. When you revise 'Climate Change' in September, this note will automatically appear alongside environmental laws. This is how you build a connected brain."</p>
                                          </div>
                                          <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:shadow-2xl hover:bg-white transition-all duration-500">
                                              <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center mb-6 text-orange-600 group-hover:scale-110 transition-transform"><MousePointer2 className="w-7 h-7" /></div>
                                              <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8">Hyperlinking logic</h4>
                                              <p className="text-base md:text-lg text-slate-500 leading-[1.6] italic font-light">"If you mention 'The Constitution' in an article about Digital Rights, link it to your 'Basic Structure Doctrine' master-note. Lateral thinking is the difference between a 70 score and a 100 score."</p>
                                          </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic">Solving the "Decay" Problem: The 48-Hour Loop</h2>
                                <section className="space-y-6">
                                    <p>
                                        Information is like a battery; it loses charge over time. If you write a note today, you will forget 80% of it within 4 days unless you <strong>Re-activate</strong> it. 
                                    </p>
                                     <div className="p-10 md:p-12 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-center bg-white shadow-xl hover:shadow-2xl transition-all duration-500 group">
                                          <div className="shrink-0 bg-emerald-600 p-8 rounded-3xl shadow-xl italic text-white font-black text-lg uppercase leading-tight group-hover:scale-110 transition-transform">Revise<br/>Cycle</div>
                                          <p className="text-base md:text-lg italic text-slate-500 font-light leading-[1.6]">"Never add a new note without spending 5 minutes skimming a note from 48 hours ago. This creates a 'Memory Chain'. By November, you won't be 'learning' your notes; you will be 'recalling' a lifelong friend."</p>
                                     </div>
                                    <p>
                                        At ResultPrep, we suggest using "Active Recall" questions at the top of every note. Instead of reading the content, try answering the questions first. If you fail, only then read the note. This forces your brain to work harder, solidifying the data.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic">Final thoughts: Your Future Self is Counting on You</h2>
                                <section className="space-y-6">
                                    <p>
                                        Imagine yourself on November 20th. You are stressed. You have 7 days left. You open your folder. Do you see a chaotic mess of newspaper clippings, or a clean, tagged, and logical <strong>Master Vault</strong> of knowledge?
                                    </p>
                                    <p>
                                        Note-making is an investment. Every hour you spend structuring your notes today is 5 hours saved in the final week of exam preparation. Use colors, use the 4-layer system, and most importantly, stay consistent. 
                                    </p>
                                    <p>
                                        The NLU list is filled with students who weren't necessarily the smartest, but the most <strong>organized</strong>. Become the librarian of your own success. 
                                    </p>
                                    <p>
                                        Keep writing, keep linking, and keep thriving. The vault is waiting.
                                    </p>
                                     <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                          <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[100px]"></div>
                                          <div className="relative z-10">
                                              <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                  <StickyNote className="w-8 h-8 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /> "The Master Vault"
                                              </h4>
                                              <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't build your second brain from scratch. Get access to our NLU-verified Notion master-vault, pre-indexed with 2024's critical topics."</p>
                                              <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Access the Vault <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share method</span>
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
