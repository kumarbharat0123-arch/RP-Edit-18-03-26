import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, BarChart, Users, Star } from "lucide-react"

export default function IpmatPage() {
  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">IPMAT Preparation</h1>
            <p className="text-xl text-slate-300 max-w-2xl">
              Targeting IIM Indore, IIM Rohtak, and JIPMAT. Get the most rigorous training for the prestigious 5-year
              Integrated Program in Management.
            </p>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Why IPMAT at ResultPrep?</h2>
              <p className="text-slate-600">
                Our IPMAT curriculum is designed by alumni of top IIMs, ensuring you get the exact strategies needed to
                crack the Quantitative Ability (SA & MCQ) and Verbal Ability sections.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "QA Specialist", icon: BarChart },
                  { label: "VA Mentorship", icon: GraduationCap },
                  { label: "GD/PI Prep", icon: Users },
                  { label: "IIM Mock Tests", icon: Star },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 bg-slate-50 p-3 rounded-lg border border-slate-100"
                  >
                    <feature.icon className="h-5 w-5 text-indigo-600" />
                    <span className="font-medium text-slate-800">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center text-slate-400">
              [VIDEO: IPMAT CLASSROOM SESSION OR IIM CAMPUS WALK]
            </div>
          </div>

          <div className="bg-indigo-50 rounded-3xl p-10 mb-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold">Available Batches</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "3 Month Crash", desc: "Intensive prep for 2025" },
                { title: "Class 12th Batch", desc: "1-year comprehensive" },
                { title: "Class 11-12th", desc: "2-year foundation" },
                { title: "Class 9-10th", desc: "Bridge program" },
              ].map((batch, idx) => (
                <Card key={idx} className="border-none shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">{batch.title}</h3>
                    <p className="text-sm text-slate-500 mb-4">{batch.desc}</p>
                    <Button variant="outline" className="w-full bg-transparent">
                      Enquire Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Media Space */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">IIM Call Getters Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-video bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400"
                >
                  [PHOTO/VIDEO: STUDENT SUCCESS STORY {i}]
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
