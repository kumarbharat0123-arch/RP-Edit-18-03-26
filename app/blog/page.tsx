import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { BlogPattern } from "@/components/blog-pattern"
import { BLOG_POSTS, CATEGORIES } from "@/lib/blog"

export default function BlogPage() {
  const featuredPost = BLOG_POSTS[0]; // For demonstration, using first post as featured
  const gridPosts = BLOG_POSTS.slice(1);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Hero Section */}
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 font-medium">Resources & Insights</h1>
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Expert guidance, preparation strategies, and the latest updates on CLAT, IPMAT, and entrance exams
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article - Balanced Professional Layout */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <Card className="border border-slate-100 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)] rounded-[2rem] overflow-hidden group bg-white">
                <div className="grid md:grid-cols-1 lg:grid-cols-4 gap-0">
                  {/* Left Column: Structured Visual (1/4 width) */}
                  <div className="lg:col-span-1 bg-slate-50 relative min-h-[300px] lg:min-h-full">
                    <div className="absolute inset-0 opacity-100 transition-opacity duration-700">
                      <BlogPattern index={0} className="w-full h-full scale-110 transition-transform duration-1000 group-hover:scale-100" />
                    </div>
                    {/* Subtle Brand Accent Overlay (Very Light) */}
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-transparent"></div>
                    <div className="absolute top-6 left-6 bg-orange-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black tracking-[0.2em] uppercase shadow-lg z-10">
                      Featured
                    </div>
                  </div>

                  {/* Right Column: Clean Content (3/4 width) */}
                  <CardContent className="lg:col-span-3 p-8 md:p-12 lg:p-16 flex flex-col justify-center items-center text-center space-y-6">
                    <div className="flex items-center gap-6 text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-orange-600" />
                        {featuredPost.date}
                      </span>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                      <span className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-orange-600" />
                        {featuredPost.read}
                      </span>
                    </div>
                    
                    <div className="space-y-4">
                      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif text-slate-900 leading-[1.2] tracking-tight transition-colors duration-500 group-hover:text-orange-600">
                        {featuredPost.title}
                      </h2>
                      <p className="text-slate-600 leading-relaxed text-base lg:text-lg font-light max-w-2xl mx-auto opacity-70">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <Link href={`/blog/post/${featuredPost.slug}`} className="w-full flex justify-center pt-4">
                      <Button className="bg-orange-600 hover:bg-blue-600 text-white rounded-full w-fit px-12 py-7 text-xl font-black transition-all duration-500 shadow-xl shadow-orange-600/20 hover:scale-105 active:scale-95">
                        Read Full Article
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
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
                    variant={cat.slug === "all" ? "default" : "outline"}
                    className={`rounded-full transition-all duration-300 ${cat.slug === "all"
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

        {/* Blog Grid - Pinterest Masonry Style */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {gridPosts.map((post, i) => (
                <div key={i} className="break-inside-avoid">
                  <Link href={`/blog/post/${post.slug}`} className="block group">
                    <Card
                      className="h-full border border-slate-100 shadow-md rounded-[2rem] overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white"
                    >
                      <CardContent className="p-0">
                        <div className={`relative overflow-hidden ${
                          i % 3 === 0 ? "aspect-[4/3]" : i % 3 === 1 ? "aspect-square" : "aspect-video"
                        } bg-slate-50`}>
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
                          <div className="pt-2 flex justify-center">
                            <Button className="bg-orange-600 hover:bg-blue-600 text-white rounded-full px-10 py-5 text-sm font-black transition-all duration-500 shadow-lg shadow-orange-600/20 hover:scale-105 active:scale-95">
                              Read Full Article
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
