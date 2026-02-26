import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function CUETPage() {
  const batches = [
    { name: "3 Months Crash Course", duration: "Post-Boards Intensive", price: "Best for immediate prep" },
    { name: "12th Standard Regular", duration: "Full Year", price: "Concurrent with Boards" },
    { name: "9th-10th Foundation", duration: "2 Years", price: "Building Basics" },
  ]

  return (
    <div className="flex flex-col min-h-screen relative top-20">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-teal-900 to-teal-800 text-white py-24">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6">CUET Coaching</h1>
            <p className="text-xl text-teal-100 max-w-3xl mb-8">
              Expert guidance for Common University Entrance Test. Target Delhi University, BHU, and other top central
              universities with our domain-specific and general test preparation.
            </p>
            <Button size="lg" className="bg-teal-500 hover:bg-teal-600">
              Start Your Prep
            </Button>
          </div>
        </section>

        <section className="py-20 container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">CUET Program Options</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {batches.map((batch) => (
              <Card key={batch.name} className="hover:border-teal-500 transition-colors">
                <CardHeader>
                  <CardTitle>{batch.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {batch.duration}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-6">{batch.price}</p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" /> Domain Knowledge Sessions
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" /> General Test Mastery
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" /> Language Proficiency
                    </li>
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
