import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, GraduationCap, Users2, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function FacultyPage() {
  const faculty = [
    {
      name: "Mr. B. Srinivas",
      dept: "Quantitative Aptitude",
      qualification: "Subject Expert",
      experience: "25+ Years",
      highlight: "Ex-Vice Principal, KV",
      bio: "An expert in quantitative aptitude and reasoning, Mr. Srinivas brings over 25 years of dedicated teaching experience. Having served as Vice Principal at Kendriya Vidyalaya, he combines strong academic leadership with deep subject expertise.",
      philosophy: "Math is logic in its purest form - master the logic, and the numbers will follow.",
      photo: "/Mr. B. Srinivas.png",
    },
    {
      name: "Mr. Rajat Tanwar",
      dept: "Legal Aptitude",
      qualification: "Legal Associate",
      experience: "15+ Years",
      highlight: "ISRO",
      bio: "An alumnus of NUSRL, Rajat currently serves as a Legal Associate and brings over 5 years of experience, along with strong legal clarity and depth of understanding, to his teaching. He focuses on building strong conceptual foundations in legal reasoning.",
      philosophy: "Law is best understood through reasoning, discussion, and practice, not passive watching.",
      photo: "/Mr. Rajat Tanwar.jpg",
    },
    {
      name: "Mr. Bharat Singh",
      dept: "Logical Reasoning",
      qualification: "Govt. Counsel",
      experience: "10+ Years",
      highlight: "Supreme Court",
      bio: "A practicing advocate with over 10 years of hands-on experience in litigation and case handling, Bharat currently appears before the Hon’ble Supreme Court as Government Counsel. He brings real courtroom thinking into the classroom.",
      philosophy: "Logic is not guesswork. It is disciplined thinking backed by clarity and consistency.",
      photo: "/Mr. Bharat Singh.jpg",
    },
    {
      name: "Mr. Ahsan Ahmad",
      dept: "G.K. & Current Affairs",
      qualification: "Subject Matter Expert",
      experience: "8+ Years",
      highlight: "General Studies",
      bio: "Specializing in static GK and current affairs, Mr. Ahsan is known for turning information into understanding. With a sharp focus on context and relevance, he goes beyond headlines to connect news with history and governance.",
      philosophy: "Awareness is not about memorizing facts, but understanding their impact.",
      photo: "/Person.png",
    },
    {
      name: "Mr. Quasain Akram",
      dept: "English Comprehension",
      qualification: "Alumnus",
      experience: "7+ Years",
      highlight: "NUSRL Ranchi",
      bio: "Mr. Akram, an alumnus of NUSRL, focuses on building sharp critical reading skills, structured thinking, and precision in language. His approach enables students to break down complex passages and construct clear arguments.",
      philosophy: "Clear thinking begins with clear language and disciplined reasoning.",
      photo: "/Mr. Quassain Akram.jpg",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main className="flex-grow pt-20">

        {/* Simple & Sober Hero Section */}
        <section className="bg-blue-900 text-white py-24 mb-16">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
              Learn from the <span className="text-orange-400 italic">Academic Veterans</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Our faculty consists of practicing advocates and veteran educators who believe in the unmatched power of offline mentorship.
            </p>
          </div>
        </section>

        {/* Why Our Faculty Section */}
        <section className="py-16 bg-white border-b border-t border-slate-200">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">
                  Beyond Instruction: <br />
                  <span className="text-blue-900">The Power of Presence</span>
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Every member of our team transitioned from high-scale online teaching to focused offline coaching. They witnessed firsthand how in-person interaction transforms silent screens into vibrant centers of learning.
                </p>
                <div className="space-y-3">
                  {[
                    "Mentors who know every student by name",
                    "Instant feedback during critical practice hours",
                    "Peer learning environment that drives healthy competition",
                    "1:1 strategy sessions for exam temperament"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-blue-900 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                  <div className="text-3xl font-black text-blue-900 mb-1">25+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                  <div className="text-3xl font-black text-blue-900 mb-1">MAX 20</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Students/Batch</div>
                </div>
                <div className="col-span-2 bg-blue-900 p-6 rounded-xl text-center text-white">
                  <Users2 className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-xl font-bold mb-1">Direct Access</div>
                  <div className="text-sm text-white/80">To NLU & IIM Alumni</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Showcase - Clean Cards with Original Aspect Ratios */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Expertise That Delivers Results</h2>
              <div className="w-16 h-1 bg-blue-900 mx-auto rounded-full" />
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              {faculty.map((member, idx) => (
                <Card
                  key={idx}
                  className="group overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 bg-white rounded-2xl"
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">

                      {/* Photo Section - Standardized Size/Crop */}
                      <div className="w-full md:w-2/5 p-6 flex justify-center items-start">
                        <div className="relative w-full max-w-[220px] aspect-[4/5] overflow-hidden rounded-xl shadow-sm border border-slate-200 bg-slate-100">
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>

                      {/* Info Section */}
                      <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                        <div className="mb-6">
                          <h3 className="text-3xl font-bold text-slate-900 mb-2 font-serif">
                            {member.name}
                          </h3>
                          <div className="text-slate-600 font-medium text-sm mb-4">
                            <span>Faculty | {member.dept}</span>
                          </div>
                          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                            {member.bio}
                          </p>
                        </div>

                        {/* Philosophy Quote - Interactive Callout Box */}
                        <div className="mt-8">
                          <div className="relative bg-slate-50 group-hover:bg-blue-50/50 rounded-xl p-5 border border-slate-100 group-hover:border-blue-100 transition-colors duration-300">
                            <Quote className="w-8 h-8 text-blue-900/10 absolute -top-3 -left-2 transform rotate-180" />
                            <p className="text-sm font-medium italic text-slate-700 leading-relaxed relative z-10">
                              "{member.philosophy}"
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA - Clean Blue Theme */}
        <section className="py-20 bg-blue-900 text-white">
          <div className="container mx-auto px-6 text-center max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
              Your Journey to NLU or IIM <br />
              <span className="text-orange-400">Starts with the Right Mentor</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book-trial">
                <Button size="lg" className="bg-orange-500 text-white hover:bg-black px-8 h-14 text-lg rounded-full font-bold shadow-sm transition-colors border-none">
                  Book a Free Trial Session
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="bg-orange-500 text-white hover:bg-black px-8 h-14 text-lg rounded-full font-medium transition-colors border-none">
                  Speak to a Counselor
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}

