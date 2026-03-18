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
    Gavel,
    ShieldCheck,
    BookOpen,
    Target,
    Zap,
    Scale as ScaleIcon,
    Scale,
    Library,
    CheckCircle2,
    Search,
    Divide,
    Brain,
    Lock,
    Unlock,
    Activity,
    Compass
} from "lucide-react"
import Link from "next/link"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"

export default function LegalReasoningBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 200) + 400);
    const [comments] = useState(getRandomComments(Math.floor(Math.random() * 2) + 7));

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
                                The Legal Blueprint: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Mastering CLAT Legal Reasoning</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 28, 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-orange-400" />
                                    21 min read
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
                                        Legal Reasoning is the "Maha-Section" of the CLAT paper. It accounts for 25% of your marks, but more importantly, it determines your <strong>Legal Aptitude</strong>—the very quality NLUs are looking for. Many students approach this section with fear, thinking they need to memorize every article of the Constitution. The truth is far simpler: Legal Reasoning is a test of <strong>Logic applied to Law</strong>.
                                    </p>
                                    <p className="mt-6">
                                        At ResultPrep, we've developed a proprietary system called the "Principle-Fact Architecture" to help students solve complex legal passages with 100% accuracy. In this 1500-word deep-dive, we deconstruct the core legal subjects (Torts, Contracts, Crimes, Constitution), reveal the hidden traps examiners set, and show you how to read a legal passage like a seasoned Supreme Court lawyer. This is your definitive manual for Legal mastery.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">01. The IRAC Framework: The Lawyer's Secret Weapon</h2>
                                <section className="space-y-6">
                                    <p>
                                        To master the 2025 CLAT pattern, you must stop reading for the story and start reading for the structure. Every legal problem can be solved using the <strong>IRAC Method</strong>: <i>Issue, Rule, Application, and Conclusion.</i>
                                    </p>
                                    <div className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><Gavel className="w-32 h-32 text-orange-400 group-hover:rotate-12 transition-transform duration-700" /></div>
                                        <h4 className="text-3xl font-bold mb-8 text-orange-400 italic font-black tracking-tighter uppercase underline decoration-orange-400/30 underline-offset-8">The IRAC Breakdown:</h4>
                                        <ul className="space-y-8">
                                            <li className="flex gap-6">
                                                <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20">I</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white uppercase tracking-widest text-xs block mb-2 font-black">Issue Identification:</strong> What is the core conflict? (e.g., Is there a valid contract? Did X commit trespass?)</p>
                                             </li>
                                             <li className="flex gap-6">
                                                 <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-blue-600/20">R</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white uppercase tracking-widest text-xs block mb-2 font-black">Rule/Principle:</strong> Isolate the exact legal rule provided in the passage. Ignore your outside knowledge of the IPC or Constitution.</p>
                                             </li>
                                             <li className="flex gap-6">
                                                 <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-emerald-600/20">A</div>
                                                 <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white uppercase tracking-widest text-xs block mb-2 font-black">Application:</strong> Map the specific facts of the case onto the conditions of the rule. This is the most critical step.</p>
                                             </li>
                                        </ul>
                                    </div>
                                    <p className="italic text-slate-500 text-sm border-l-2 border-slate-200 pl-4 font-medium">Pro-Tip: Most students fail because they jump from 'Issue' directly to 'Conclusion' based on their "gut feeling." Use IRAC to force your brain to follow a logical path.</p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black">02. Deep-Dive: The Law of Torts (Civil Wrongs)</h2>
                                <section className="space-y-6">
                                    <p>
                                        In the Law of Torts, the primary goal is not to punish, but to <strong>Compensate</strong>. In CLAT, you will frequently encounter cases of Negligence, Nuisance, and Defamation. 
                                    </p>
                                    <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                         <h4 className="text-xl font-bold text-blue-900 mb-4 italic uppercase tracking-tighter font-black">Spotting Negligence:</h4>
                                          <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light">"To prove negligence, you must satisfy three conditions: (1) Duty of Care, (2) Breach of Duty, and (3) Damage. If any one of these is missing in the facts, the defendant is NOT liable. Always look for the 'Reasonable Man' standard mentioned in the passage."</p>
                                    </div>
                                    <p>
                                        Watch out for the "Strict Liability" vs. "Absolute Liability" distinction. If a hazardous substance escapes (Rylands v Fletcher), strict liability applies. But if the enterprise is inherently dangerous (MC Mehta v Union of India), absolute liability has NO exceptions. No act of god, no third-party interference—just pure liability.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">03. Mastering Contracts: The Art of the Deal</h2>
                                <section className="space-y-6">
                                    <p>
                                        Contract Law in CLAT is essentially a game of "When did the clock start?" You must master the exact moment an offer is accepted and when a revocation becomes effective.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter underline decoration-emerald-200"><CheckCircle2 className="w-6 h-6 text-emerald-600" /> Offer vs. Invitation</h4>
                                            <p className="text-base md:text-lg text-slate-600 italic font-light mb-4">"A display of goods in a shop window is an <strong>Invitation to Treat</strong>, not an offer."</p>
                                            <p className="text-base md:text-lg text-slate-400 font-light leading-[1.6]">The merchant isn't offering to sell; they are inviting YOU to make an offer. This nuance is used in 30% of contract passages.</p>
                                        </div>
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500 text-orange-950">
                                            <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter underline decoration-orange-200"><Activity className="w-6 h-6 text-orange-600" /> Consideration</h4>
                                             <p className="text-base md:text-lg text-slate-900 italic font-light mb-4">"Something in return (Quid Pro Quo)."</p>
                                             <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6]">Consideration doesn't need to be 'adequate' (balanced in value), but it MUST be 'real'. A promise to pay ₹1 for a ₹1 Crore house is a valid contract.</p>
                                        </div>
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">04. Criminal Law: Mens Rea vs. Actus Reus</h2>
                                <section className="space-y-6">
                                    <p>
                                        In Criminal Law, the state is the prosecutor. The most important concept is <strong>Intention</strong>. To convict someone of a crime, you must prove they had a guilty mind (Mens Rea) and performed a guilty act (Actus Reus).
                                    </p>
                                    <div className="p-12 bg-orange-50 border-2 border-dashed border-orange-200 rounded-[3rem] flex flex-col md:flex-row gap-10 items-center hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <div className="shrink-0 bg-orange-600 p-8 rounded-[2rem] shadow-xl italic text-white font-black text-xl uppercase tracking-tighter text-center leading-none">THE<br/>GUILT<br/>MATRIX</div>
                                          <p className="text-base md:text-lg italic text-slate-600 font-light leading-[1.6]">
                                            "In CLAT, pay close attention to 'Knowledge' vs 'Intention'. If someone drives a car into a crowd to kill a specific person, that is Intention. If they drive into a crowd while drunk, not caring who dies, that is Knowledge of likely harm. The legal consequences differ significantly."
                                         </p>
                                    </div>
                                    <p>
                                        Master the "Right to Private Defense." You can use force to protect your body or property, but it must be <strong>Proportional</strong> to the threat. If someone slaps you, you cannot shoot them and claim private defense.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">05. Constitutional Law: The Golden Triangle</h2>
                                <section className="space-y-6">
                                    <p>
                                        The Supreme Court has often called Articles 14, 19, and 21 the "Golden Triangle." They provide the core of our Fundamental Rights. 
                                    </p>
                                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] italic">
                                        <h4 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2 italic uppercase tracking-tighter"><ShieldCheck className="w-5 h-5 text-slate-600" /> Article 21: The Powerhouse</h4>
                                        <p className="text-xs text-slate-500 leading-loose font-medium">
                                            "Protection of Life and Personal Liberty." The Court has interpreted this so broadly that it now includes the right to privacy, the right to a clean environment, and even the right to sleep. In your passage, if the State takes any action that affects a person's dignity, look for an Article 21 violation.
                                        </p>
                                    </div>
                                    <p>
                                        Remember: Fundamental Rights are not absolute. They are subject to "Reasonable Restrictions." If a passage mentions a law restricting free speech (Art 19), your job is to check if that restriction is "Reasonable" (e.g., for national security or public order).
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black text-center underline decoration-orange-200 underline-offset-8">Conclusion: Becoming the Jurist</h2>
                                <section className="space-y-6">
                                    <p>
                                        Legal reasoning is not a subject you study; it is a <strong>Cognitive Skill</strong> you develop. You are training your brain to think like a judge—neutral, logical, and anchored strictly to the principles provided. 
                                    </p>
                                    <p>
                                        Spend 30 minutes every day reading 'The Indian Express' or 'The Hindu' editorial pages. Not for the news, but for the <strong>Arguments</strong>. How does the author build their case? What evidence do they use? This is the same logic you will use in the exam hall.
                                    </p>
                                    <p>
                                        Ready to elevate your legal game? Join our ResultPrep 'Courtroom Simulations' where we tackle the toughest legal passages ever written for CLAT and analyze every trap together.
                                    </p>
                                    <div className="p-16 bg-slate-900 text-white rounded-[4rem] mt-24 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-4xl font-serif mb-8 flex items-center justify-center gap-4 italic font-black tracking-tighter">
                                                <Target className="w-10 h-10 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Legal Diagnostic"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto leading-loose font-light mb-12 italic text-lg px-4">"Is your legal reasoning sound? Get a free diagnostic test and a 1-on-1 feedback session with NLU alumni who have topped the CLAT."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-4 px-12 py-6 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Talk to a Mentor <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share law</span>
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
