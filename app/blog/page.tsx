import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, BookOpen, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">Resources & Insights</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Expert guidance, preparation strategies, and the latest updates on CLAT, IPMAT, and entrance exams
              </p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <Card className="border-none shadow-2xl rounded-3xl overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 relative">
                    <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                      <div className="text-slate-400 font-medium">Space for Featured Article Image</div>
                    </div>
                    <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Featured
                    </div>
                  </div>
                  <CardContent className="p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Dec 15, 2024
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />8 min read
                      </span>
                    </div>
                    <h2 className="text-3xl font-serif text-slate-900 mb-4">
                      Complete CLAT 2025 Preparation Strategy: A Month-by-Month Guide
                    </h2>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Master the art of CLAT preparation with our comprehensive guide covering logical reasoning, legal
                      aptitude, current affairs, and time management strategies that helped our AIR 15 topper succeed.
                    </p>
                    <Link href="/blog/clat-2025-strategy">
                      <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full w-fit">
                        Read Full Article <ArrowRight className="w-4 h-4 ml-2" />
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
              {["All Articles", "CLAT Prep", "IPMAT Tips", "Study Strategies", "Current Affairs", "Mock Tests"].map(
                (cat, i) => (
                  <Button
                    key={i}
                    variant={i === 0 ? "default" : "outline"}
                    className={`rounded-full ${
                      i === 0
                        ? "bg-orange-600 hover:bg-orange-700 text-white"
                        : "border-slate-200 hover:bg-slate-50 bg-transparent text-slate-700"
                    }`}
                  >
                    {cat}
                  </Button>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  category: "CLAT Prep",
                  title: "Top 10 Legal Reasoning Questions Every CLAT Aspirant Must Practice",
                  excerpt:
                    "Master legal reasoning with these crucial question types that appear frequently in CLAT exams.",
                  date: "Dec 10, 2024",
                  read: "6 min",
                  icon: BookOpen,
                },
                {
                  category: "IPMAT Tips",
                  title: "Quantitative Aptitude Shortcuts for IPMAT: Save 30% Time",
                  excerpt:
                    "Learn advanced techniques and mental math tricks used by IIM toppers to solve quant problems faster.",
                  date: "Dec 8, 2024",
                  read: "7 min",
                  icon: Target,
                },
                {
                  category: "Study Strategy",
                  title: "How to Balance School and Entrance Exam Preparation in Class 12",
                  excerpt:
                    "A practical timetable and prioritization framework for managing boards and competitive exams.",
                  date: "Dec 5, 2024",
                  read: "5 min",
                  icon: TrendingUp,
                },
                {
                  category: "Current Affairs",
                  title: "December 2024 Current Affairs Digest for CLAT",
                  excerpt: "Monthly compilation of important national and international events for CLAT preparation.",
                  date: "Dec 1, 2024",
                  read: "10 min",
                  icon: BookOpen,
                },
                {
                  category: "Mock Tests",
                  title: "How to Analyze Your CLAT Mock Test Performance Effectively",
                  excerpt:
                    "A step-by-step guide to identifying weak areas and improving accuracy through mock analysis.",
                  date: "Nov 28, 2024",
                  read: "8 min",
                  icon: Target,
                },
                {
                  category: "IPMAT Tips",
                  title: "Common Mistakes in IPMAT Verbal Ability Section",
                  excerpt: "Avoid these frequent errors that cost students marks in reading comprehension and grammar.",
                  date: "Nov 25, 2024",
                  read: "6 min",
                  icon: TrendingUp,
                },
              ].map((article, i) => (
                <Card
                  key={i}
                  className="border-none shadow-lg rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <article.icon className="w-12 h-12 text-slate-300" />
                      </div>
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-700">
                        {article.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {article.read}
                        </span>
                      </div>
                      <h3 className="text-xl font-serif text-slate-900 group-hover:text-orange-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm">{article.excerpt}</p>
                      <Button
                        variant="ghost"
                        className="text-orange-600 hover:text-orange-700 p-0 h-auto font-semibold"
                      >
                        Read More <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" className="rounded-full border-slate-200 hover:bg-slate-50 px-8 bg-transparent">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
