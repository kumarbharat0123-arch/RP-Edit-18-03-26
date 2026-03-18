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
    AlertTriangle,
    Zap,
    Target,
    Activity,
    Brain,
    Rocket,
    CheckCircle2,
    Gavel,
    ShieldAlert,
    XCircle,
    Search,
    Divide,
    Maximize2,
    Scale,
    Library,
    Compass,
    History
} from "lucide-react"
import Link from "next/link"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"

export default function LegalMistakesBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 200) + 350);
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
                                The Danger Zone: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">5 Deadly Mistakes in Legal Aptitude</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 2, 2024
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
                                        Legal Aptitude is a section where "Common Sense" is your biggest enemy. In most subjects, being a well-read, socially conscious student helps you. In Legal Reasoning, however, having a "Heart" can actually lead to negative marks. The examiners at NLU are not testing your empathy; they are testing your <strong>Clinical Logic</strong>—your ability to apply a rigid rule to a messy set of facts without letting your personal bias interfere.
                                    </p>
                                    <p className="mt-6">
                                        Over the last decade, we at ResultPrep have seen brilliant students fail because of the same five recurring errors. These aren't conceptual mistakes; they are <strong>structural failures</strong> in how the brain processes information. In this 1500-word deep-dive, we deconstruct the "Moral Projection Trap," the "Outside Knowledge Fallacy," and the "Conjunction Error" using high-stakes simulations. If you can eliminate these five mistakes, your Legal score will jump by 10 points overnight. Welcome to the "Danger Zone"—let's make sure you survive it.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">01. The "Moral Projection" Trap</h2>
                                <section className="space-y-6">
                                    <p>
                                        This is the most common mistake. You read a fact where a poor person steals a loaf of bread to feed a starving child. The <strong>Moral Brain</strong> screams: "He is innocent, he had no choice!" The <strong>Legal Brain</strong> (following the principle) must calmly state: "Theft is the unauthorized taking of property. The motive is irrelevant. Guilty."
                                    </p>
                                    <div className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl group">
                                        <div className="absolute top-0 right-0 p-8 opacity-20"><ShieldAlert className="w-32 h-32 text-orange-400 group-hover:rotate-6 transition-transform duration-700" /></div>
                                        <h4 className="text-3xl font-bold mb-8 text-orange-400 italic font-black tracking-tighter uppercase underline decoration-orange-400/30 underline-offset-8">The "Robot" Protocol:</h4>
                                        <ul className="space-y-8">
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-orange-600/20 group-hover:scale-110 transition-transform">!</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-orange-400 uppercase tracking-widest text-xs block mb-2 font-black">Emotional Detachment:</strong> Treat the characters in the facts as 'Subject X' and 'Subject Y'. Do not identify with their struggle. If you feel 'sorry' for someone, you are about to lose marks.</p>
                                            </li>
                                            <li className="flex gap-6 group">
                                                <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-bold text-lg shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">!</div>
                                                <p className="text-base md:text-lg font-light leading-[1.6] text-slate-300"><strong className="text-white border-b border-blue-400 uppercase tracking-widest text-xs block mb-2 font-black">Stick to the 'Ratio':</strong> If the principle doesn't specifically mention 'necessity' as a defense, it is NOT a defense. CLAT is a closed-system logic game.</p>
                                            </li>
                                        </ul>
                                    </div>
                                    <p className="italic text-slate-500 text-sm border-l-2 border-slate-200 pl-4 font-medium">Pro-Tip: When you find yourself thinking "But that's not fair!", highlight that thought. That is your bias, and the examiners have placed it there intentionally to distract you from the principle.</p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6 uppercase tracking-tighter italic font-black font-black">02. The "Outside Knowledge" Fallacy</h2>
                                <section className="space-y-6">
                                    <p>
                                        You are a smart student. You know that the age of majority in India is 18. You know that a contract with a minor is void-ab-initio. But what if the principle in the passage says: "For the purpose of this question, a person becomes an adult at 12"?
                                    </p>
                                    <div className="p-10 md:p-12 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                         <h4 className="text-xl md:text-2xl font-bold text-blue-900 mb-6 italic uppercase tracking-tighter font-black decoration-blue-200 underline underline-offset-8">The "Bounded Rationality" Rule:</h4>
                                          <p className="text-base md:text-lg text-blue-800 leading-[1.6] italic font-light">"The four walls of the passage are your entire universe. Do not use IPC sections, Constitution articles, or Supreme Court news unless the passage explicitly provides them. CLAT is a test of <strong>Analytical Application</strong>, not Legal Memory. If the passage says the sky is green for the purpose of the law, then for those 30 seconds, the sky is green."</p>
                                    </div>
                                    <p>
                                        Many students lose marks because they "know too much." They bring in recent amendments or specific case-laws that haven't been mentioned in the passage. Remember: the principle is the <strong>Supreme Law</strong> of the paper.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6 uppercase tracking-tighter italic font-black">03. The Conjunction Catastrophe (And vs. Or)</h2>
                                <section className="space-y-6">
                                    <p>
                                        In law, one word changes everything. Look at these two principles which seem similar but are legally opposites. This is where 90% of beginners tumble.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter underline decoration-emerald-200"><CheckCircle2 className="w-8 h-8 text-emerald-600" /> Version A</h4>
                                             <p className="text-xl md:text-2xl text-slate-900 italic font-black mb-4">"Intention <strong>AND</strong> Harm must exist for liability."</p>
                                             <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6]">This is a <strong>Joint Constraint</strong>. Requires BOTH to be present. If intention exists but no harm occurs, there is NO liability under this rule.</p>
                                         </div>
                                         <div className="p-10 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter underline decoration-orange-200"><XCircle className="w-8 h-8 text-orange-600" /> Version B</h4>
                                             <p className="text-xl md:text-2xl text-slate-900 italic font-black mb-4">"Intention <strong>OR</strong> Harm must exist for liability."</p>
                                             <p className="text-base md:text-lg text-slate-600 font-light leading-[1.6]">This is a <strong>Disjunctive Logic</strong>. Requires ONLY ONE. If harm exists even without intention (Strict Liability), then YES, liability is triggered.</p>
                                        </div>
                                    </div>
                                    <div className="mt-8 p-6 bg-emerald-600/5 border border-emerald-100 rounded-2xl italic text-xs font-medium text-emerald-800 leading-relaxed">
                                        Critical Marker: Always circle the 'AND's and 'OR's in your first reading. They are the binary code of the principle. Missing one conjunction is the difference between a +1 and a -0.25.
                                    </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black">04. Fallacy of the Converse (Directional Logic)</h2>
                                <section className="space-y-6">
                                    <p>
                                        If the principle states: "All trespassers shall be prosecuted," it DOES NOT mean "All people being prosecuted are trespassers." This is the <strong>Directional Trap</strong>.
                                    </p>
                                    <div className="p-10 md:p-12 bg-orange-50 border-2 border-dashed border-orange-200 rounded-[3rem] flex flex-col md:flex-row gap-10 items-center hover:bg-white hover:shadow-2xl transition-all duration-500 group">
                                         <div className="shrink-0 bg-orange-600 p-10 rounded-[2.5rem] shadow-2xl shadow-orange-600/30 italic text-white font-black text-2xl uppercase tracking-tighter text-center leading-none -rotate-3 group-hover:rotate-0 transition-transform duration-500">THE<br/>LOGIC<br/>GATE</div>
                                          <p className="text-base md:text-lg italic text-slate-600 font-light leading-[1.6]">
                                             "This is called 'Inverse Logic'. Paper-setters will often take a valid principle and flip it in the options. If you pick a 'Sounding-Right' option that reverses the cause-and-effect relationship, you've fallen for the Converse Fallacy. Always draw an arrow: A {"->"} B."
                                          </p>
                                    </div>
                                    <p>
                                        In the exam hall, map the principle. If Condition A leads to Conclusion B, then finding Conclusion B doesn't automatically imply Condition A. This sounds simple now, but under a 2-minute-per-passage pressure, it's the most frequent logic gap we see in mocks.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6 uppercase tracking-tighter italic font-black">05. Drowning in the 'Obiter' (Noise vs. Signal)</h2>
                                <section className="space-y-6">
                                    <p>
                                        When reading a long legal passage (modern CLAT style), students get distracted by the "Obiter Dicta"—the padding. This includes the facts of legacy cases, the judge's personal philosophy, or the history of the law. They forget to isolate the <strong>Ratio Decidendi</strong> (The actual reason for the decision).
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <h4 className="text-xl md:text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><Brain className="w-8 h-8 text-slate-600" /> The Signal Extraction Method:</h4>
                                         <p className="text-base md:text-lg text-slate-600 leading-[1.6] font-light">
                                             Ignore the "Why" and focus on the "What." Ask: <strong className="text-slate-900 border-b border-orange-200 italic">"If I do X, will I be liable for Y according to this specific passage?"</strong>. If the passage says 'Justice must be done though the heavens fall,' that is Obiter. If it says 'Liability arises if the damage was foreseeable,' that is Ratio. Solve for the foreseeable damage, not the falling heavens.
                                         </p>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6 uppercase tracking-tighter italic font-black text-center underline decoration-orange-200 underline-offset-8">Conclusion: The Clinical Gaze</h2>
                                <section className="space-y-6">
                                    <p>
                                        Legal reasoning is not about being a "Good Person." It is about being a <strong>Precise Machine</strong>. You are a technician troubleshooting a logical script. If the script says "Action A results in Penalty B," you must execute that script regardless of your feelings about the action or the penalty.
                                    </p>
                                    <p>
                                        Start solving legal passages with a red pen. Every time you find yourself making a moral judgment or using outside news, mark a 'Bias' flag. Train your brain to be a clinical, emotionless processor of principles. Master these 5 corrections, and your NLU admission moves from 'Possibility' to 'Certainty'.
                                    </p>
                                    <p>
                                        Ready to see these principles in action? We hold weekly 'Logic Labs' where we deconstruct real CLAT passages and hunt for these traps together. Join the elite prep circle today.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                        <div className="relative z-10">
                                            <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                <Target className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "The Strategy Deep-Dive"
                                            </h4>
                                            <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"Don't leave your legal career to luck. Get a personalized roadmap and diagnostic analysis from NLU alumni who have seen every trap in the book."</p>
                                            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Talk to a Mentor <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share clarity</span>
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
