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
    Type,
    Brain,
    PencilLine,
    Search,
    Divide,
    CheckCircle2,
    BookOpen,
    Zap,
    Scale,
    Ear,
    AlertTriangle,
    Repeat,
    ArrowRightLeft,
    ScrollText,
    Sparkles
} from "lucide-react"
import { BlogComments } from "@/components/blog-comments"
import { getRandomComments } from "@/lib/mock-comments"
import Link from "next/link"

export default function GrammarBlogPage() {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 120);
    const [comments] = useState(getRandomComments(6));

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
                                Grammar for Aptitude Tests: <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">Why Your "Ears" are Lying to You</span>
                            </h1>
                            
                            <div className="flex items-center justify-center gap-6 text-xs md:text-sm text-slate-400 font-bold uppercase tracking-widest">
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-orange-400" />
                                    September 25, 2024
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
                                        For most students, and even many adults, grammar is an intuitive skill. You read a sentence, and if it "sounds" wrong, you change it. This is perfectly acceptable for casual conversation or even a business email. But when you step into the world of high-stakes aptitude tests like CLAT, IPMAT, or even the GMAT, your "ears" become your greatest liability. Exam setters are experts at crafting sentences that <strong>sound right but are logically and grammatically flawed</strong>.
                                    </p>
                                    <p className="mt-6">
                                        The shift you must make is from <strong>Intuitive Reading</strong> to <strong>Mechanical Analysis</strong>. In this comprehensive guide, we will dismantle the most common grammar traps and introduce the "ResultPrep Grammar Framework." This system doesn't require you to be a Shakespeare scholar; it only requires you to be a logical detective. Let's explore why your intuition is failing you and how to build a bulletproof grammar strategy.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">The "Sound Test" Fallacy: Why Intuition Fails</h2>
                                <section className="space-y-6">
                                    <p>
                                        The "Sound Test" is the most common reason for negative marking in English sections. Why? Because the English we speak is often grammatically incorrect "Slang." 
                                    </p>
                                     <div className="p-10 md:p-12 bg-red-50 border border-red-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <h4 className="text-xl md:text-2xl font-bold text-red-900 mb-6 flex items-center gap-2 italic uppercase tracking-tighter decoration-red-200 underline underline-offset-8"><Ear className="w-8 h-8 text-red-600" /> The Lie Your Ear Tells You</h4>
                                         <p className="text-lg md:text-xl text-red-800 italic mb-6 font-bold leading-tight">"The list of participants ARE on the table."</p>
                                         <p className="text-base md:text-lg text-red-700 leading-[1.6] font-light">
                                             Your ear hears "Participants are" and thinks "That's fine." But the subject is <strong className="text-red-900 border-b border-red-200">THE LIST</strong> (singular), not the participants. The correct sentence is "The list of participants IS on the table." 
                                             <br /><br />
                                             In CLAT, they will put 15 words between the subject and the verb. By the time your ear reaches the verb, it has forgotten the subject.
                                         </p>
                                     </div>
                                    <p>
                                        To beat this, you must learn to <strong>Identify the Core</strong>. Every sentence, no matter how long, has a simple subject and a simple verb. Your first job is to ignore the "fluff"—the prepositional phrases, the relative clauses, and the adjectives—to find if the subject and verb are in agreement.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-blue-600 pl-6">Pillar 1: Subject-Verb "Distractors"</h2>
                                <section className="space-y-6">
                                    <p>
                                        Exam setters love "Distractors"—words that look like they change the number of the subject but don't. Memorizing these is the fastest way to gain 2-3 extra marks.
                                    </p>
                                    <div className="p-10 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden shadow-2xl">
                                         <div className="absolute top-0 right-0 p-8 opacity-10"><Brain className="w-32 h-32 text-blue-400" /></div>
                                         <h4 className="text-2xl font-bold mb-8 text-blue-400 uppercase tracking-widest italic font-black">The "Singular" Trap List:</h4>
                                         <p className="text-base md:text-lg mb-8 text-slate-400 font-light leading-[1.6]">The following words do NOT make a subject plural. If the first noun is singular, the whole thing remains singular:</p>
                                         <ul className="grid md:grid-cols-2 gap-4">
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> As well as
                                             </li>
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> Along with
                                             </li>
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> Together with
                                             </li>
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> In addition to
                                             </li>
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> Accompanied by
                                             </li>
                                             <li className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 text-base md:text-lg font-light hover:bg-white/10 transition-colors group/item">
                                                 <div className="w-2 h-2 rounded-full bg-blue-500 group-hover/item:scale-150 transition-transform"></div> Except
                                             </li>
                                         </ul>
                                         <p className="text-sm mt-10 text-blue-300 italic font-bold tracking-tight bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 inline-block">Example: "The Captain, along with his teammates, <span className="underline decoration-blue-500 underline-offset-4 font-black">was</span> awarding a trophy."</p>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-emerald-600 pl-6">Pillar 2: The Logic of Parallelism</h2>
                                <section className="space-y-6">
                                    <p>
                                        Parallelism is about balance. If you are listing items, they must all be in the same grammatical form. This isn't just a rule; it’s a <strong>Logic Filter</strong>.
                                    </p>
                                    <div className="grid md:grid-cols-2 gap-8">
                                         <div className="p-10 bg-emerald-50 border border-emerald-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl font-bold text-emerald-900 mb-4 italic uppercase tracking-tighter decoration-emerald-200 underline underline-offset-8">The List Failure</h4>
                                             <p className="text-base md:text-lg text-emerald-800 leading-[1.6] font-light italic">"He likes swimming, hiking, and to run."</p>
                                             <p className="text-xs text-emerald-600 font-bold uppercase mt-4 tracking-widest bg-emerald-100 inline-block px-3 py-1 rounded-full">Wrong</p>
                                         </div>
                                         <div className="p-10 bg-blue-50 border border-blue-100 rounded-[2.5rem] relative overflow-hidden group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-600/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                             <h4 className="text-xl font-bold text-blue-900 mb-4 italic uppercase tracking-tighter decoration-blue-200 underline underline-offset-8">The Balanced Logic</h4>
                                             <p className="text-base md:text-lg text-blue-800 leading-[1.6] font-light italic">"He likes swimming, hiking, and running."</p>
                                             <p className="text-xs text-blue-600 font-bold uppercase mt-4 tracking-widest bg-blue-100 inline-block px-3 py-1 rounded-full">Correct</p>
                                         </div>
                                     </div>
                                    <p>
                                        In complex passages, parallelism traps often live within comparisons. "The roads of Delhi are better than London." This is logically flawed. Roads can only be compared to roads, not to a city. The fix: "The roads of Delhi are better than <span className="font-bold">those of</span> London."
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Pillar 3: The "Dangling" Modifier</h2>
                                <section className="space-y-6">
                                    <p>
                                        A modifier describes a noun. A "Dangling" modifier is like a post-it note that has fallen off its object and stuck to the wrong one. This produces humorous but logically incorrect sentences that aptitude tests LOVE.
                                    </p>
                                    <div className="p-10 md:p-12 bg-orange-50 border border-orange-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all duration-500">
                                         <h4 className="text-xl md:text-2xl font-bold text-orange-900 mb-6 flex items-center gap-2 italic uppercase tracking-tighter decoration-orange-200 underline underline-offset-8"><AlertTriangle className="w-8 h-8 text-orange-600" /> The Modifier Trap</h4>
                                         <p className="text-lg md:text-xl text-orange-800 italic mb-6 font-bold leading-tight">"Walking down the street, the trees were beautiful."</p>
                                         <p className="text-base md:text-lg text-orange-700 leading-[1.6] font-light">
                                             This sentence implies that <strong className="text-orange-900 border-b border-orange-200">the trees were walking down the street</strong>. The modifier "Walking down the street" must modify a person. 
                                             <br /><br />
                                             <span className="font-bold text-orange-900 italic underline decoration-orange-400 underline-offset-4">Correct:</span> "Walking down the street, <span className="font-black text-orange-900">I noticed</span> the trees were beautiful."
                                         </p>
                                     </div>
                                    <p>
                                        Whenever a sentence starts with a verb ending in "-ing" (a participle phrase), look immediately for the very first noun that follows the comma. That noun <strong>MUST</strong> be the one doing the action described in the phrase.
                                    </p>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-slate-900 pl-6">The ResultPrep "3-Step Scan"</h2>
                                <section className="space-y-6">
                                    <p>
                                        Instead of reading for "flavor," use this mechanical checklist for every sentence in an Error Spotting or Sentence Improvement question:
                                    </p>
                                    <div className="space-y-6">
                                         <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-orange-200 transition-all duration-500 group">
                                             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-orange-100 group-hover:scale-110 transition-transform"><Search className="w-8 h-8 text-orange-600" /></div>
                                             <div>
                                                 <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Step 1: Check Agreement</h4>
                                                 <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Isolate the subject and verb. Ignore the fluff. Do the singulars and plurals match? (50% of errors are here).</p>
                                             </div>
                                         </div>
                                         <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all duration-500 group">
                                             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-blue-100 group-hover:scale-110 transition-transform"><Repeat className="w-8 h-8 text-blue-600" /></div>
                                             <div>
                                                 <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Step 2: Check Tense Consistency</h4>
                                                 <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Does the sentence start in the past and suddenly jump to the present for no logical reason? Tenses must remain stable within a single logical event.</p>
                                             </div>
                                         </div>
                                         <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-emerald-200 transition-all duration-500 group">
                                             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl shadow-emerald-100 group-hover:scale-110 transition-transform"><ArrowRightLeft className="w-8 h-8 text-emerald-600" /></div>
                                             <div>
                                                 <h4 className="text-xl font-bold text-slate-900 mb-2 italic uppercase tracking-tighter">Step 3: Check Logical Comparisons</h4>
                                                 <p className="text-base md:text-lg text-slate-500 italic font-light leading-[1.6]">Are you comparing apples to apples? Look for "than", "as...as", and "compared to". Make sure the nouns are comparable.</p>
                                             </div>
                                         </div>
                                     </div>
                                </section>

                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 pt-8 leading-[1.3] border-l-4 border-orange-600 pl-6">Final Thoughts: Grammar is Logic</h2>
                                <section className="space-y-6">
                                    <p>
                                        The biggest secret of the 100th percentile is that they don't see English as an "Art"; they see it as a "Code." If you follow the syntax rules, the meaning is preserved. If you break them, the logic breaks.
                                    </p>
                                    <p>
                                        Stop worrying about how many books you’ve read in your life. You can master the 50 key grammar rules in two weeks of focused study. Once you have them, you won't need to "feel" if a sentence is right; you will <strong>KNOW</strong> it is right. 
                                    </p>
                                    <p>
                                        Practice identifying these patterns in every editorial you read from tomorrow. Within a week, the traps will start "glowing" on the page, and your negative marks will vanish.
                                    </p>
                                    <div className="p-10 md:p-12 bg-slate-900 text-white rounded-[2.5rem] mt-12 text-center shadow-2xl relative overflow-hidden group">
                                         <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 blur-[100px]"></div>
                                         <div className="relative z-10">
                                             <h4 className="text-2xl md:text-3xl font-serif mb-4 flex items-center justify-center gap-3 italic font-black tracking-tighter">
                                                 <Sparkles className="w-8 h-8 text-orange-400 group-hover:scale-125 transition-transform duration-500" /> "From Intuition to Certainty"
                                             </h4>
                                             <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-[1.6] font-light mb-6 italic">"The rules are your shield. The logic is your sword. Go forth and conquer the verbal section!"</p>
                                             <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-black transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest">Talk to a Verbal Expert <ChevronRight className="w-4 h-4" /></Link>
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
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Share tips</span>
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
