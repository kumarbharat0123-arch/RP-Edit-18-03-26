import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Star, Award, TrendingUp, Users, GraduationCap } from "lucide-react"

export default function ResultsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-600 text-white text-sm font-bold mb-6">
              <Trophy className="w-4 h-4" />
              Hall of Excellence
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">Our Success Stories</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Every rank represents a dream realized. Meet the students who trusted ResultPrep and secured their place
              in India's most prestigious institutions.
            </p>
          </div>
        </section>

        {/* Statistics Banner */}
        <section className="py-16 border-y border-slate-100">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { icon: Users, number: "1200+", label: "Total Selections" },
                { icon: Trophy, number: "45", label: "Top 100 Ranks" },
                { icon: GraduationCap, number: "18", label: "NLUs Covered" },
                { icon: Award, number: "96%", label: "Success Rate" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-orange-100 mx-auto mb-4 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
                  <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CLAT Toppers 2024 */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">CLAT 2024 Toppers</h2>
              <p className="text-lg text-slate-600">Our students who secured top ranks in National Law Universities</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Aditi Sharma",
                  rank: "AIR 15",
                  college: "NLSIU Bangalore",
                  score: "128.5/150",
                  program: "2-Year Foundation",
                  gender: "female",
                },
                {
                  name: "Rahul Mehta",
                  rank: "AIR 28",
                  college: "NALSAR Hyderabad",
                  score: "125/150",
                  program: "1-Year Intensive",
                  gender: "male",
                },
                {
                  name: "Priya Desai",
                  rank: "AIR 42",
                  college: "NLUD Delhi",
                  score: "122.5/150",
                  program: "2-Year Foundation",
                  gender: "female",
                },
                {
                  name: "Arjun Singh",
                  rank: "AIR 67",
                  college: "WBNUJS Kolkata",
                  score: "119/150",
                  program: "3-Month Crash",
                  gender: "male",
                },
                {
                  name: "Sneha Kapoor",
                  rank: "AIR 89",
                  college: "NLU Jodhpur",
                  score: "117/150",
                  program: "1-Year Intensive",
                  gender: "female",
                },
                {
                  name: "Karthik Reddy",
                  rank: "AIR 95",
                  college: "HNLU Raipur",
                  score: "116.5/150",
                  program: "2-Year Foundation",
                  gender: "male",
                },
              ].map((topper, i) => (
                <Card
                  key={i}
                  className="border-none shadow-xl rounded-3xl overflow-hidden group hover:scale-105 transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <div className="aspect-[4/5] bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                      <img src={`/topper-${i + 1}.jpg`} alt={topper.name} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        {topper.rank}
                      </div>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-2xl font-serif text-slate-900">{topper.name}</h3>
                      <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                        <GraduationCap className="w-4 h-4" />
                        {topper.college}
                      </div>
                      <div className="pt-2 border-t border-slate-100 space-y-1 text-sm text-slate-600">
                        <p>
                          Score: <span className="font-bold text-slate-900">{topper.score}</span>
                        </p>
                        <p>
                          Program: <span className="font-medium">{topper.program}</span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* IPMAT Success Stories */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">IPMAT 2024 Success</h2>
              <p className="text-lg text-slate-600">Students who cracked IIM entrances</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Rohan Kumar", rank: "AIR 12", college: "IIM Indore" },
                { name: "Anjali Patel", rank: "AIR 24", college: "IIM Rohtak" },
                { name: "Vishal Jain", rank: "AIR 38", college: "IIM Indore" },
                { name: "Meera Iyer", rank: "AIR 56", college: "IIM Rohtak" },
              ].map((topper, i) => (
                <Card key={i} className="border-none shadow-lg rounded-2xl">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 mx-auto mb-4 flex items-center justify-center">
                      <Award className="w-10 h-10 text-indigo-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{topper.name}</h3>
                    <div className="text-orange-600 font-bold text-lg mb-1">{topper.rank}</div>
                    <div className="text-slate-600 text-sm">{topper.college}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Year-wise Comparison */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-serif text-slate-900 mb-12 text-center">Year-over-Year Growth</h2>
              <Card className="border-none shadow-xl rounded-3xl">
                <CardContent className="p-10">
                  <div className="space-y-8">
                    {[
                      { year: "2024", selections: 285, top100: 12, avg: "AIR 450" },
                      { year: "2023", selections: 242, top100: 9, avg: "AIR 520" },
                      { year: "2022", selections: 198, top100: 7, avg: "AIR 605" },
                      { year: "2021", selections: 156, top100: 4, avg: "AIR 720" },
                    ].map((data, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between pb-6 border-b border-slate-100 last:border-0"
                      >
                        <div className="flex items-center gap-6">
                          <div className="text-3xl font-bold text-orange-600 w-20">{data.year}</div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-3">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <span className="text-slate-600">
                                <span className="font-bold text-slate-900">{data.selections}</span> Total Selections
                              </span>
                            </div>
                            <div className="text-sm text-slate-500">
                              {data.top100} in Top 100 • Avg Rank: {data.avg}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Hear From Our Toppers</h2>
              <p className="text-xl text-slate-400">Real students sharing their ResultPrep journey</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="aspect-video bg-slate-800 rounded-3xl overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed/zCdiR764gKQ"
                  title="Student Success Story"
                  className="w-full h-full rounded-3xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-video bg-slate-800 rounded-3xl overflow-hidden relative group cursor-pointer"
                >
                  <img
                    src={`/video-thumb-${i}.jpg`}
                    alt={`Student testimonial ${i}`}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
                    <div>
                      <h4 className="font-bold text-lg mb-1">Student Success Story {i}</h4>
                      <p className="text-slate-400 text-sm">AIR Holder shares experience</p>
                    </div>
                  </div>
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
