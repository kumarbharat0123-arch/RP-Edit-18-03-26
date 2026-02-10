import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Heart, Users, TrendingUp, BookOpen } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6">Our Story</h1>
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-light">
                Founded in 2018, ResultPrep has been on a mission to democratize access to India's premier Law and
                Management institutions through personalized mentorship and strategic coaching.
              </p>
            </div>
          </div>
        </section>

        {/* Offline Philosophy Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-serif text-slate-900 mb-6">Our Philosophy: Offline First</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  In an era of online everything, we remain proudly committed to in-person, classroom-based coaching.
                  Why? Because competitive exams demand focused preparation, peer interaction, and real-time mentorship
                  that no screen can replicate.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  {[
                    { stat: "95%", label: "Classroom Attendance Rate" },
                    { stat: "40%", label: "Avg. Score Boost vs Online" },
                    { stat: "Zero", label: "Online Distractions" },
                  ].map((item, i) => (
                    <div key={i} className="bg-gradient-to-br from-orange-50 to-indigo-50 p-6 rounded-2xl">
                      <p className="text-3xl font-bold text-orange-600 mb-2">{item.stat}</p>
                      <p className="text-xs text-slate-600 font-medium">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/about-classroom.jpg"
                  alt="ResultPrep offline classroom with Indian students"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <Card className="border-none shadow-xl rounded-3xl bg-gradient-to-br from-orange-600 to-orange-700 text-white">
                <CardContent className="p-12">
                  <Target className="w-12 h-12 mb-6" />
                  <h2 className="text-3xl font-serif mb-6">Our Mission</h2>
                  <p className="text-lg leading-relaxed text-orange-50">
                    To empower every student with the skills, knowledge, and confidence to crack competitive entrance
                    exams and secure admission to their dream institutions like NLUs and IIMs.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-xl rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white">
                <CardContent className="p-12">
                  <Heart className="w-12 h-12 mb-6" />
                  <h2 className="text-3xl font-serif mb-6">Our Vision</h2>
                  <p className="text-lg leading-relaxed text-indigo-50">
                    To become India's most trusted mentorship-driven coaching institute, known for our personalized
                    approach and exceptional success rate in Law and Management entrance preparation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="aspect-square bg-slate-200 rounded-3xl overflow-hidden shadow-xl relative">
                  <img
                    src="/founder-photo.jpg"
                    alt="ResultPrep Founder and Director"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-6">
                  <h2 className="text-4xl font-serif text-slate-900">Directors Message</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    ResultPrep is a focused coaching platform dedicated to academic excellence and personalized mentorship. We support students from Class 8 to Class 12 and beyond in building strong academic foundations. Our programs cover competitive exams such as CLAT, AILET, CUET, IPMAT, and other aptitude-based tests.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    At ResultPrep, we emphasize concept clarity, consistency, and disciplined preparation. Our curriculum is carefully designed by experienced faculty with exam-oriented insight. We help students develop critical thinking and problem-solving skills, not just rote learning. Each student receives individual attention to identify strengths and overcome challenges. Regular mock tests, assessments, and doubt-solving sessions form a core part of our approach.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Progress is closely tracked to ensure steady improvement and confidence.
                    We believe coaching goes beyond exams and shapes independent, capable learners. Our classrooms encourage discussion, inquiry, and peer learning. ResultPrep stands as a reliable academic partner in every student’s journey to success.
                  </p>
                  <div className="flex items-center gap-4 pt-4">
                    <Award className="w-6 h-6 text-orange-600" />
                    <span className="text-slate-700 font-medium">
                      With Dedication, Team ResultPrep
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">What We Stand For</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Our core values define every interaction, every lesson, and every success story at ResultPrep.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: Users,
                  title: "Personalized Attention",
                  desc: "Small batch sizes ensure every student gets individualized mentorship and support.",
                },
                {
                  icon: TrendingUp,
                  title: "Result-Oriented",
                  desc: "We track progress meticulously with weekly tests and personalized performance analytics.",
                },
                {
                  icon: BookOpen,
                  title: "Holistic Development",
                  desc: "Beyond academics, we focus on building confidence, critical thinking, and interview skills.",
                },
              ].map((value, i) => (
                <Card key={i} className="border-none shadow-lg rounded-3xl">
                  <CardContent className="p-10 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-orange-100 mx-auto mb-6 flex items-center justify-center">
                      <value.icon className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{value.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Timeline */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif mb-16 text-center">Our Journey</h2>
              <div className="space-y-12">
                {[
                  {
                    year: "2018",
                    title: "Founded in Bengaluru",
                    desc: "Started with a single batch of 12 CLAT aspirants.",
                  },
                  {
                    year: "2019",
                    title: "First AIR Achievement",
                    desc: "Our students secured All India Ranks in CLAT, AILET etc. marking our breakthrough.",
                  },
                  {
                    year: "2022",
                    title: "Expanded to IPMAT & Management",
                    desc: "Launched specialized programs for IIM entrance preparation.",
                  },
                  {
                    year: "2024",
                    title: "250+ Selections",
                    desc: "With a proven track record of success, ResultPrep consistently delivers results across top competitive exams.",
                  },
                ].map((milestone, i) => (
                  <div key={i} className="flex gap-8 items-start">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-2xl bg-orange-600 flex items-center justify-center font-bold text-xl">
                        {milestone.year}
                      </div>
                    </div>
                    <div className="pt-2">
                      <h3 className="text-2xl font-serif mb-2">{milestone.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Accreditations & Awards */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-slate-900 mb-4">Testimonials</h2>
              <p className="text-xl text-slate-600">
                Our testimonials reflect the real experiences and honest journeys of students who trusted ResultPrep. They highlight consistent guidance, concept clarity, and the confidence students gained on their path to success.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                "Best Law Coaching Institute 2023",
                "Top IPMAT Prep Center - Bangalore",
                "Excellence in Student Mentorship Award",
                "ISO 9001:2015 Certified",
              ].map((award, i) => (
                <Card key={i} className="border-none shadow-lg rounded-2xl">
                  <CardContent className="p-6 text-center">
                    <Award className="w-10 h-10 text-orange-600 mx-auto mb-4" />
                    <p className="text-sm font-medium text-slate-700">{award}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
