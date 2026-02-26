import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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
              <Button size="lg" className="bg-white text-indigo-900 font-bold hover:bg-indigo-50">
                Book Counseling
              </Button>
            </div>
            <div className="relative group">
              <div className="bg-indigo-800/20 aspect-video rounded-3xl overflow-hidden border border-indigo-700/50 flex items-center justify-center">
                <span className="text-indigo-400 font-medium">IIM-B Campus Insight Video</span>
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
