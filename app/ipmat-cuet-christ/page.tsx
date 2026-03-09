import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function IntegratedPage() {
  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-indigo-950 text-white py-24 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

          <div className="container mx-auto px-4 text-center relative z-10">
            <Badge className="mb-6 bg-sky-500 hover:bg-sky-600 transition-colors uppercase tracking-widest px-4 py-1.5 rounded-full border-none">Integrated Master Program</Badge>
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-tight leading-tight">
              IPMAT + CUET + <br />
              <span className="text-sky-400 italic">Christ University</span>
            </h1>
            <p className="text-xl text-indigo-200/80 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              A comprehensive program designed for students targeting top management and liberal arts colleges. One
              program, multiple targets, unmatched success rate.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
              {[
                { title: "3 Months", desc: "Post-Boards Intensive" },
                { title: "1 Year", desc: "For Class 12th Students" },
                { title: "2 Year", desc: "For Class 11th & 12th" }
              ].map((item, i) => (
                <div key={i} className="bg-indigo-900/40 backdrop-blur-md p-8 rounded-[2rem] border border-indigo-500/20 hover:border-sky-500/40 transition-all duration-300 hover:-translate-y-1 shadow-xl">
                  <h3 className="font-bold text-2xl mb-2 text-white">{item.title}</h3>
                  <p className="text-sky-400 font-medium tracking-wide uppercase text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
            <Link href="/contact">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-emerald-900/20 duration-300 font-bold border-none">
                Enquire Now
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
