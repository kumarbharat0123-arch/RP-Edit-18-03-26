import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { BLOG_POSTS } from "@/lib/blog"
import { notFound } from "next/navigation"

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow pt-32 pb-24">
                <article>
                    {/* Post Header */}
                    <header className="bg-slate-50 py-20 border-b border-slate-100">
                        <div className="container mx-auto px-6">
                            <div className="max-w-3xl mx-auto">
                                <Link href="/blog" className="inline-flex items-center text-orange-600 font-bold mb-8 hover:gap-2 transition-all">
                                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                                </Link>
                                <div className="flex items-center gap-4 text-sm text-slate-400 mb-6 font-medium uppercase tracking-wider">
                                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
                                        {post.category}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        {post.read}
                                    </span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-serif text-slate-900 mb-8 leading-tight">
                                    {post.title}
                                </h1>
                                <p className="text-xl text-slate-600 leading-relaxed font-light italic">
                                    {post.excerpt}
                                </p>
                            </div>
                        </div>
                    </header>

                    {/* Post Content */}
                    <div className="container mx-auto px-6 py-20">
                        <div className="max-w-3xl mx-auto">
                            {post.content ? (
                                <div className="prose prose-slate prose-lg lg:prose-xl prose-headings:font-serif prose-headings:text-slate-900 prose-p:text-slate-600 prose-strong:text-slate-900 prose-li:text-slate-600 leading-[1.5]">
                                    <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
                                </div>
                            ) : (
                                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center">
                                    <post.icon className="w-16 h-16 text-slate-300 mx-auto mb-6" />
                                    <h2 className="text-2xl font-serif text-slate-900 mb-4">Content Cloning in Progress</h2>
                                    <p className="text-slate-600 mb-8">
                                        I am currently extracting the full content for this specific article from the live ResultPrep blog to ensure 100% accuracy.
                                    </p>
                                </div>
                            )}

                            <div className="mt-20 pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                                <div>
                                    <h4 className="text-lg font-serif text-slate-900 mb-2">Want personalized guidance?</h4>
                                    <p className="text-slate-600 text-sm">Join our next batch and get mentored by toppers.</p>
                                </div>
                                <Link href="/contact">
                                    <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8 py-6 h-auto transition-all">
                                        Book Free Trial Session
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </article>
            </main>
            <Footer />
        </div>
    )
}
