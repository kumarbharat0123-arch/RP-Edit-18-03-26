import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { BlogPattern } from "@/components/blog-pattern"
import { BLOG_POSTS, CATEGORIES } from "@/lib/blog"
import { notFound } from "next/navigation"

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category: categorySlug } = await params;
    const category = CATEGORIES.find((c) => c.slug === categorySlug);

    if (!category || categorySlug === "all") {
        notFound();
    }

    const filteredPosts = BLOG_POSTS.filter((post) => post.categorySlug === categorySlug);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow pt-32 pb-24">
                {/* Hero Section */}
                <section className="bg-slate-50 py-20">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 font-medium">{category.name}</h1>
                            <p className="text-lg text-slate-600 leading-relaxed font-light">
                                Explore our latest {category.name} articles, preparation strategies, and expert insights.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Category Tabs */}
                <section className="py-16 border-y border-slate-100">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-wrap justify-center gap-4">
                            {CATEGORIES.map((cat, i) => (
                                <Link href={cat.slug === "all" ? "/blog" : `/blog/${cat.slug}`} key={i}>
                                    <Button
                                        variant={cat.slug === categorySlug ? "default" : "outline"}
                                        className={`rounded-full transition-all duration-300 ${cat.slug === categorySlug
                                            ? "bg-orange-600 hover:bg-blue-600 text-white"
                                            : "border-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-transparent text-slate-700"
                                            }`}
                                    >
                                        {cat.name}
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Blog Grid */}
                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {filteredPosts.map((post, i) => (
                                <Link href={`/blog/post/${post.slug}`} key={i} className="block group">
                                    <Card
                                        className="h-full border-none shadow-lg rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
                                    >
                                        <CardContent className="p-0">
                                            <div className="aspect-video bg-slate-50 relative overflow-hidden">
                                                <BlogPattern index={i + 1} className="w-full h-full transition-transform duration-1000 group-hover:scale-105" />
                                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-slate-700 uppercase">
                                                    {post.category}
                                                </div>
                                            </div>
                                            <div className="p-8 space-y-6">
                                                <div className="flex items-center gap-4 text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                                                    <span className="flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        {post.date}
                                                    </span>
                                                    <span className="flex items-center gap-1.5">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {post.read}
                                                    </span>
                                                </div>
                                                <h3 className="text-2xl font-serif text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                                                    {post.title}
                                                </h3>
                                                <p className="text-slate-500 leading-relaxed text-sm font-light line-clamp-3">{post.excerpt}</p>
                                                <div
                                                    className="flex items-center text-orange-600 font-bold text-sm group-hover:translate-x-2 transition-transform duration-300"
                                                >
                                                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
