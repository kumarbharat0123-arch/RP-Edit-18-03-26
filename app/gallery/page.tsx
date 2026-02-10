import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Play } from "lucide-react"

export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <section className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Life at ResultPrep</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience the vibrant offline classroom culture, peer learning, and campus life that makes ResultPrep
              unique
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-24">
            {[
              {
                query: "Indian students studying in classroom group discussion",
                span: "row-span-2",
                src: "/gallery-1.jpg",
              },
              { query: "Indian teenage students in classroom taking notes", span: "", src: "/gallery-2.jpg" },
              { query: "Indian teacher explaining on whiteboard to students", span: "", src: "/gallery-3.jpg" },
              { query: "Indian students celebrating exam success", span: "row-span-2", src: "/gallery-4.jpg" },
              { query: "Indian students in library studying together", span: "", src: "/gallery-5.jpg" },
              { query: "Indian classroom environment with students focused", span: "", src: "/gallery-6.jpg" },
              { query: "Indian students discussing notes after class", span: "row-span-2", src: "/gallery-7.jpg" },
              { query: "Indian students in coaching class attentive", span: "", src: "/gallery-8.jpg" },
            ].map((photo, i) => (
              <div
                key={i}
                className={`rounded-3xl overflow-hidden border-4 border-white shadow-lg hover:shadow-2xl transition-shadow ${photo.span || "aspect-square"}`}
              >
                <img src={photo.src || "/placeholder.svg"} alt={photo.query} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-20">
            <h2 className="text-4xl font-serif text-slate-900 text-center mb-12">Campus Life Videos</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden relative group">
                <iframe
                  src="https://www.youtube.com/embed/zCdiR764gKQ"
                  title="A Day in ResultPrep Classroom"
                  className="w-full h-full rounded-3xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden relative group cursor-pointer">
                <img
                  src="/classroom-video-thumb.jpg"
                  alt="Student testimonials from ResultPrep"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/30 mb-4">
                    <Play className="w-7 h-7 text-white fill-white" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Student Testimonials</h3>
                  <p className="text-slate-300">Hear from our toppers about campus experience</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
