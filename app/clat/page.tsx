import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, MapPin } from "lucide-react"

export default function CLATPage() {
  const batches = [
    {
      name: "3 Months Crash Course",
      duration: "Intensive",
      target: "Current Year Aspirants",
      color: "bg-orange-100 text-orange-700",
    },
    {
      name: "12th Standard Batch",
      duration: "1 Year",
      target: "Students entering Class 12",
      color: "bg-blue-100 text-blue-700",
    },
    {
      name: "2-Year Foundation",
      duration: "2 Years",
      target: "Students entering Class 11",
      color: "bg-green-100 text-green-700",
    },
    {
      name: "Early Achievers",
      duration: "2 Years",
      target: "Class 9 & 10 Students",
      color: "bg-purple-100 text-purple-700",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-600 to-indigo-700 text-white py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-3 mb-4">
                <Badge className="bg-orange-500 hover:bg-orange-600 border-none">#1 CLAT Coaching in Bengaluru</Badge>
                <Badge className="bg-white/20 hover:bg-white/30 border-none backdrop-blur-sm flex items-center gap-2">
                  <MapPin className="w-3 h-3" />
                  Offline Classroom Only
                </Badge>
              </div>
              {/* </CHANGE> */}
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">CLAT Preparation Program</h1>
              <p className="text-xl text-orange-50 mb-8 max-w-2xl leading-relaxed">
                In-person coaching at our Bengaluru campus for law entrance aspirants. From foundation batches for Class 9 to
                intensive crash courses, experience focused classroom learning.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
                  Enroll Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white/10 bg-transparent"
                >
                  Download Syllabus
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-600/50 to-transparent hidden lg:block" />
        </section>

        {/* Batch Options */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our CLAT Batch Options</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Choose the program that fits your academic timeline and career goals.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {batches.map((batch) => (
                <Card key={batch.name} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader>
                    <Badge className={`w-fit mb-2 border-none ${batch.color}`}>{batch.duration}</Badge>
                    <CardTitle className="text-xl">{batch.name}</CardTitle>
                    <CardDescription>{batch.target}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" /> Exhaustive Study Material
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" /> Weekly Mock Tests
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" /> Doubt Clearing Sessions
                      </li>
                    </ul>
                    <Button variant="outline" className="w-full bg-transparent">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Course Coverage */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Master Every Section of CLAT</h2>
                <div className="space-y-6">
                  {[
                    {
                      title: "Legal Reasoning",
                      desc: "Understanding the law, legal principles, and their application to facts.",
                    },
                    {
                      title: "Logical Reasoning",
                      desc: "Developing critical thinking and analytical problem-solving skills.",
                    },
                    { title: "English Language", desc: "Improving reading comprehension, grammar, and vocabulary." },
                    { title: "Current Affairs & GK", desc: "Special focus on legal news and general awareness." },
                    { title: "Quantitative Techniques", desc: "Data interpretation and fundamental mathematics." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{item.title}</h4>
                        <p className="text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4 italic">
                  "The CLAT curriculum at ResultPrep is meticulously crafted to ensure students don't just learn, but
                  excel."
                </h3>
                <p className="text-orange-50">— Head of Legal Aptitude</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
