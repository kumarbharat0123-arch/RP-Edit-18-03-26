import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, BookOpen, Clock, Target } from "lucide-react"

export default function AiletPage() {
  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">AILET Preparation (NLU Delhi)</h1>
            <p className="text-xl text-slate-300 max-w-2xl">
              Targeting NLU Delhi? Our specialized AILET course is designed for the unique pattern and high difficulty
              level of the All India Law Entrance Test.
            </p>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Course Highlights</h2>
              <div className="space-y-4">
                {[
                  "Specialized focus on NLU Delhi's dynamic pattern",
                  "In-depth Logical Reasoning & English comprehension",
                  "Weekly AILET-specific mock tests",
                  "One-on-one mentorship with AILET toppers",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-indigo-600" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-100 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold mb-4">Space for Campus/Student Video</h3>
              <div className="aspect-video bg-slate-300 rounded-lg flex items-center justify-center text-slate-500 font-medium">
                [VIDEO PLACEHOLDER: AILET Topper Interview or NLU Delhi Campus Tour]
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "3 Month Crash", icon: Clock },
              { title: "1 Year Program", icon: Target },
              { title: "2 Year Foundation", icon: BookOpen },
            ].map((batch, idx) => (
              <Card key={idx}>
                <CardContent className="p-8 text-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <batch.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{batch.title}</h3>
                  <p className="text-slate-600 mb-6">
                    Enroll in our {batch.title} specifically tuned for AILET 2025/26.
                  </p>
                  <Button className="w-full bg-indigo-600">Join Batch</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Media Space */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Success at NLU Delhi</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-slate-200 rounded-xl flex items-center justify-center text-slate-400"
                >
                  [PHOTO: AILET RANK {i} STUDENT]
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
