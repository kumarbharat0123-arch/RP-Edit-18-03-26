import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function IIMBangalorePage() {
  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-indigo-950 text-white py-24">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-indigo-500 mb-6 uppercase tracking-wider">IIM-B Specialists</Badge>
              <h1 className="text-5xl font-bold mb-6">IIM Bangalore IPM Preparation</h1>
              <p className="text-xl text-indigo-200 mb-8">
                Customized coaching specifically designed for the IIM Bangalore BBA(BE) and IPM entrance requirements.
                Our proximity to the IIM-B ecosystem gives us a unique edge.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-indigo-500 rounded-full" />
                  <span>Personal Interview Mastery (WAT & PI)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-indigo-500 rounded-full" />
                  <span>Advanced Analytics & Logical Testing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-indigo-500 rounded-full" />
                  <span>Business Awareness Sessions</span>
                </div>
              </div>
              <Link href="/contact">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-emerald-900/20 duration-300 font-bold border-none">
                  Enquire Now
                </Button>
              </Link>
            </div>
            <div className="relative group">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-indigo-700/50 shadow-2xl group-hover:scale-[1.02] transition-transform duration-500">
                <img
                  src="/Girl Student.png"
                  alt="IIM Bangalore Aspirant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/40 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl text-indigo-950">
                <div className="text-4xl font-bold">95%+</div>
                <div className="text-sm font-medium">Interview Conversion Rate</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
