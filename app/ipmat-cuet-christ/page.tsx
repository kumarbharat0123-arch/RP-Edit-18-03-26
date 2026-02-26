import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function IntegratedPage() {
  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-slate-900 text-white py-24">
          <div className="container mx-auto px-4 text-center">
            <Badge className="mb-6 bg-amber-500">Integrated Master Program</Badge>
            <h1 className="text-5xl font-bold mb-6">IPMAT + CUET + Christ University</h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10">
              A comprehensive program designed for students targeting top management and liberal arts colleges. One
              program, multiple targets, unmatched success rate.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="font-bold text-lg mb-2">3 Months</h3>
                <p className="text-slate-400 text-sm">Post-Boards Intensive</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="font-bold text-lg mb-2">1 Year</h3>
                <p className="text-slate-400 text-sm">For Class 12th Students</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="font-bold text-lg mb-2">2 Year</h3>
                <p className="text-slate-400 text-sm">For Class 11th & 12th</p>
              </div>
            </div>
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
              Enquire Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
