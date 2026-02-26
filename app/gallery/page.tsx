import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Play } from "lucide-react"

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <section className="container mx-auto px-6">
          <div className="text-center mb-24 md:mb-32">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Life at ResultPrep</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the vibrant offline classroom culture, peer learning, and campus life that makes ResultPrep
              unique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto mb-24 items-start pb-12">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              {[1, 4, 7].map(i => (
                <div key={i} className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-slate-100">
                  <img src={`/RP${i}.jpg`} alt={`ResultPrep Campus Gallery ${i}`} className="w-full h-auto object-cover" />
                </div>
              ))}
            </div>

            {/* Column 2 (Moved Upwards) */}
            <div className="flex flex-col gap-6 md:-mt-16">
              {[2, 5, 8, 10].map(i => (
                <div key={i} className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-slate-100">
                  <img src={`/RP${i}.jpg`} alt={`ResultPrep Campus Gallery ${i}`} className="w-full h-auto object-cover" />
                </div>
              ))}
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6">
              {[3, 6, 9].map(i => (
                <div key={i} className="rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-slate-100">
                  <img src={`/RP${i}.jpg`} alt={`ResultPrep Campus Gallery ${i}`} className="w-full h-auto object-cover" />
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
