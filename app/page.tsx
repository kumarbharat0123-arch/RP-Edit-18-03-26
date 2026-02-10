import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, Award, ShieldCheck, Users2, CalendarDays, MapPin, Quote } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

// Added specific sections for video testimonials, faculty highlights, and a structured trust-building narrative.

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main className="flex-grow">
        <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-indigo-50">
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-sm font-bold mb-8 animate-fade-in">
                  <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                  Offline Classroom Coaching • Admissions Open 2025-26
                </div>
                <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8 tracking-tight leading-[1]">
                  Focus-First <br />
                  <span className="text-orange-600">Offline Coaching</span> <br />
                  for NLU & IIM
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 mb-8 leading-relaxed">
                  Real classrooms. Real mentors. Real results.
                </p>
                <div className="flex flex-col gap-4 mb-8">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Link href="/book-trial">
                      <Button
                        size="lg"
                        className="bg-orange-600 hover:bg-orange-700 text-white px-10 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-orange-200 duration-300 w-full sm:w-auto"
                      >
                        Book a Free Trial Class
                      </Button>
                    </Link>
                    <a href="#why-offline">
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-2 border-slate-200 hover:bg-slate-50 px-8 h-14 text-lg rounded-full bg-transparent w-full sm:w-auto"
                      >
                        Why Offline?
                      </Button>
                    </a>
                  </div>
                  <div className="flex justify-center sm:justify-start">
                    <Link href="#mentors">
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-2 border-indigo-200 hover:bg-indigo-50 px-8 h-14 text-lg rounded-full bg-transparent text-indigo-700 hover:text-indigo-800"
                      >
                        Meet Our Mentors
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <Users2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span>
                      <strong className="text-slate-900">Max 20</strong> students/batch
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-orange-600" />
                    </div>
                    <span>
                      <strong className="text-slate-900">Bengaluru</strong> Campus
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                  <img
                    src="/indian-classroom.jpg"
                    alt="ResultPrep classroom with Indian students and teacher explaining on whiteboard"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                  <div className="text-3xl font-bold text-orange-600 mb-1">96%</div>
                  <div className="text-sm text-slate-600">Success Rate</div>
                </div>
                <div className="absolute -top-6 -right-6 bg-indigo-600 text-white p-6 rounded-2xl shadow-xl">
                  <div className="text-3xl font-bold mb-1">1200+</div>
                  <div className="text-sm">Students Mentored</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video & Social Proof Section - Key for Trust */}
        <section className="py-24 bg-white reveal">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                  Real Stories, <br />
                  Extraordinary Results.
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Don't just take our word for it. Watch our students explain their journey from foundation to top ranks
                  in CLAT and IPMAT.
                </p>
                <div className="space-y-4">
                  {[
                    "NLSIU Bengaluru - Preeti Yadav",
                    "NLU Delhi - Nitya",
                    "NLIU Bhopal - Jagyansh",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-slate-700">
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/testimonials">
                  <Button variant="outline" className="rounded-full border-slate-200 hover:bg-slate-50 bg-transparent">
                    Watch all student reviews
                  </Button>
                </Link>
              </div>

              {/* Featured Video Player Placeholder */}
              <div className="relative group cursor-pointer animate-float">
                <div className="aspect-video bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                  <iframe
                    src="https://www.youtube.com/embed/zCdiR764gKQ"
                    title="Student Success Story"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-100 rounded-full -z-10 blur-3xl opacity-60" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                Trusted by Families
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">What Parents Say About Us</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Real feedback from parents whose children achieved their dreams with ResultPrep
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  parent: "Mrs. Yadav",
                  student: "Mother of Preeti (AIR 91, CLAT)",
                  text: "ResultPrep's personalized attention and structured approach helped my daughter secure admission to NLSIU. The faculty went beyond teaching - they mentored her throughout the journey.",
                  rating: 5,
                },
                {
                  parent: "Mr. Singh",
                  student: "Father of Nitya (NLU Delhi)",
                  text: "The doubt-clearing sessions and mock test analysis made all the difference. Karthik's confidence grew tremendously under the guidance of experienced mentors here.",
                  rating: 5,
                },
                {
                  parent: "Mrs. Patel",
                  student: "Mother of Jagyansh (AIR 314, CLAT)",
                  text: "Best decision we made was enrolling Anjali at ResultPrep. Small batch sizes ensured individual attention, and the results speak for themselves.",
                  rating: 5,
                },
              ].map((testimonial, i) => (
                <Card key={i} className="border-none shadow-xl rounded-3xl bg-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
                  <CardContent className="p-10 relative z-10">
                    <Quote className="w-10 h-10 text-orange-200 mb-6" />
                    <p className="text-slate-700 leading-relaxed mb-6 italic">{testimonial.text}</p>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <div className="border-t border-slate-100 pt-4">
                      <p className="font-bold text-slate-900">{testimonial.parent}</p>
                      <p className="text-sm text-slate-500">{testimonial.student}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/testimonials">
                <Button
                  variant="outline"
                  className="rounded-full border-slate-200 hover:bg-slate-50 px-8 bg-transparent"
                >
                  Read All Success Stories
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Offline is Better Section */}
        <section id="why-offline" className="py-32 bg-white scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-20">
                <span className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-4 block">
                  The ResultPrep Difference
                </span>
                <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8 leading-tight">
                  Why Offline Beats <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">
                    Online Coaching
                  </span>
                </h2>
                <p className="text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                  While online platforms offer convenience, nothing replaces the focused environment, peer interaction,
                  and real-time mentorship of a physical classroom.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mb-20">
                {[
                  {
                    icon: "🎯",
                    title: "Zero Distractions",
                    benefit: "Real-time doubt clearing, immediate feedback",
                    desc: "No social media, no tabs, no notifications. Our classroom environment is designed for deep focus and maximum retention.",
                    online: "Endless distractions at home",
                    offline: "100% focused learning environment",
                  },
                  {
                    icon: "🤝",
                    title: "Peer Learning",
                    benefit: "Competitive spirit, group discussions, mock debates",
                    desc: "Learn from your batchmates, participate in live discussions, and build healthy competitive spirit that drives excellence.",
                    online: "Isolated learning experience",
                    offline: "Collaborative classroom dynamics",
                  },
                  {
                    icon: "⏱️",
                    title: "Structured Discipline",
                    benefit: "Weekly mentor reviews, fixed schedules",
                    desc: "Fixed schedules, mandatory attendance, and a routine that builds exam temperament and time management skills.",
                    online: "Self-discipline challenges",
                    offline: "Enforced structure & accountability",
                  },
                  {
                    icon: "👨‍🏫",
                    title: "Live Faculty Interaction",
                    benefit: "Raise hand, get instant answers in class",
                    desc: "Raise your hand, get instant answers. No waiting in chat queues or struggling alone with concepts.",
                    online: "Delayed responses, chat-based support",
                    offline: "Immediate clarification from faculty",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-orange-50 via-white to-indigo-50 p-10 rounded-3xl border-2 border-slate-100 hover:border-orange-200 transition-all hover:shadow-xl"
                  >
                    <div className="text-5xl mb-6">{item.icon}</div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-orange-600 font-semibold mb-4 text-lg">{item.benefit}</p>
                    <p className="text-slate-600 leading-relaxed mb-8 text-lg">{item.desc}</p>
                    <div className="grid grid-cols-2 gap-6 pt-6 border-t-2 border-slate-200">
                      <div>
                        <p className="text-xs text-red-600 font-bold uppercase mb-2 tracking-wider">❌ Online</p>
                        <p className="text-sm text-slate-500 line-through">{item.online}</p>
                      </div>
                      <div>
                        <p className="text-xs text-green-600 font-bold uppercase mb-2 tracking-wider">✅ Offline</p>
                        <p className="text-sm text-slate-900 font-bold">{item.offline}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 text-white p-16 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-40 h-40 bg-orange-500 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10">
                  <h3 className="text-3xl md:text-4xl font-serif mb-8 text-balance">
                    40% improvement in mock scores after switching to offline
                  </h3>
                  <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                    Students who switched from online to offline coaching with ResultPrep saw an average 40% improvement
                    in their mock test performance within 3 months.
                  </p>
                  <Link href="/book-trial">
                    <Button
                      size="lg"
                      className="bg-orange-600 hover:bg-orange-700 text-white px-6 md:px-10 h-12 md:h-14 text-base md:text-lg rounded-full shadow-2xl"
                    >
                      Experience Classroom Advantage
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Student Journey Flow Section */}
        <section className="py-24 bg-gradient-to-br from-slate-50 to-indigo-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4 block">
                How It Works
              </span>
              <h2 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">
                Your Journey to <span className="text-orange-600">Success</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our structured offline approach ensures every student gets personalized attention at each step
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    step: "01",
                    title: "Live Classroom",
                    desc: "Interactive sessions with max 20 students, ensuring individual attention",
                    icon: "👥",
                  },
                  {
                    step: "02",
                    title: "Doubt Sessions",
                    desc: "Daily dedicated slots for one-on-one doubt clearing with subject experts",
                    icon: "❓",
                  },
                  {
                    step: "03",
                    title: "Mentor Feedback",
                    desc: "Weekly progress reviews with personal mentors, customized study plans",
                    icon: "📊",
                  },
                  {
                    step: "04",
                    title: "Mock Analysis",
                    desc: "In-depth mock test analysis, error tracking, and improvement strategies",
                    icon: "📝",
                  },
                ].map((item, i) => (
                  <div key={i} className="relative group">
                    <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all h-full border-2 border-transparent hover:border-orange-200">
                      <div className="text-6xl mb-6">{item.icon}</div>
                      <div className="text-orange-600 font-bold text-sm mb-3">STEP {item.step}</div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    {i < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                        <ArrowRight className="w-8 h-8 text-orange-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-16">
              <Link href="/schedule">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-indigo-200 hover:bg-indigo-50 px-10 h-14 text-lg rounded-full bg-white"
                >
                  View Detailed Class Schedule
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Specialized Programs - Clean Grid Layout */}
        <section className="py-24 bg-[#F8F9FA]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <span className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                  Our Expertise
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight mb-4">
                  Tailored offline pathways to top institutions
                </h2>
                <p className="text-xl text-slate-600">Small batches, personal mentors, campus-based learning</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "CLAT & AILET",
                  sub: "For NLU Aspirants",
                  desc: "Daily classroom sessions with live mock tests and personalized legal reasoning training",
                  benefit: "Real-time doubt clearing + Weekly mentor reviews",
                  link: "/clat",
                },
                {
                  title: "IPMAT Indore & Rohtak",
                  sub: "The IIM Advantage",
                  desc: "In-person quant drills, group study sessions, and face-to-face interview prep",
                  benefit: "Offline practice slots + Mentor 1:1s",
                  link: "/ipmat",
                },
                {
                  title: "Integrated CUET + Christ",
                  sub: "Central University Prep",
                  desc: "Classroom coaching for CUET, Christ, and SET with daily attendance tracking",
                  benefit: "Live peer discussions + Campus mock exams",
                  link: "/ipmat-cuet-christ",
                },
              ].map((item, i) => (
                <Link href={item.link} key={i} className="group">
                  <Card className="h-full border-2 border-slate-100 shadow-lg hover:shadow-2xl hover:border-orange-200 transition-all duration-500 rounded-3xl overflow-hidden bg-white">
                    <CardContent className="p-10 flex flex-col h-full">
                      <div className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                        Offline Classroom Only
                      </div>
                      <span className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wide">
                        {item.sub}
                      </span>
                      <h3 className="text-3xl font-serif text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed mb-6 flex-grow text-lg">{item.desc}</p>
                      <div className="bg-indigo-50 p-4 rounded-xl mb-6">
                        <p className="text-indigo-900 font-semibold text-sm">✓ {item.benefit}</p>
                      </div>
                      <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                        Explore Program{" "}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Offline is Better Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                  The ResultPrep Difference
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">
                  Why Offline Beats Online, Every Time
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  While online platforms offer convenience, nothing replaces the focused environment, peer interaction,
                  and real-time mentorship of a physical classroom.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mb-16">
                {[
                  {
                    title: "Zero Distractions",
                    desc: "No social media, no tabs, no notifications. Our classroom environment is designed for deep focus and maximum retention.",
                    online: "Endless distractions at home",
                    offline: "100% focused learning environment",
                  },
                  {
                    title: "Real-Time Doubt Clearing",
                    desc: "Raise your hand, get instant answers. No waiting in chat queues or struggling alone with concepts.",
                    online: "Delayed responses, chat-based support",
                    offline: "Immediate clarification from faculty",
                  },
                  {
                    title: "Peer Learning & Competition",
                    desc: "Learn from your batchmates, participate in live discussions, and build healthy competitive spirit that drives excellence.",
                    online: "Isolated learning experience",
                    offline: "Collaborative classroom dynamics",
                  },
                  {
                    title: "Structured Discipline",
                    desc: "Fixed schedules, mandatory attendance, and a routine that builds exam temperament and time management skills.",
                    online: "Self-discipline challenges",
                    offline: "Enforced structure and accountability",
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-gradient-to-br from-orange-50 to-indigo-50 p-10 rounded-3xl">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{item.desc}</p>
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                      <div>
                        <p className="text-xs text-red-600 font-bold uppercase mb-2">Online</p>
                        <p className="text-sm text-slate-500 line-through">{item.online}</p>
                      </div>
                      <div>
                        <p className="text-xs text-green-600 font-bold uppercase mb-2">Offline</p>
                        <p className="text-sm text-slate-900 font-semibold">{item.offline}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 text-white p-12 md:p-16 rounded-[3rem] text-center">
                <h3 className="text-3xl md:text-4xl font-serif mb-6">Experience the Classroom Advantage</h3>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
                  Visit our campus, meet our faculty, and see why students who switch from online to offline coaching
                  with us see an average 40% improvement in mock test scores.
                </p>
                <Link href="/book-trial">
                  <Button
                    size="lg"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-10 h-14 text-lg rounded-full"
                  >
                    Book a Campus Visit
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Programs - Clean Grid Layout */}
        <section className="py-24 bg-[#F8F9FA]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <span className="text-orange-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                  Our Expertise
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                  Tailored pathways to <br />
                  India's top institutions.
                </h2>
              </div>
              <Link href="/courses">
                <Button variant="link" className="text-orange-600 p-0 text-lg h-auto flex items-center gap-2">
                  View all 12 programs <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "CLAT & AILET",
                  sub: "For NLU Aspirants",
                  desc: "Comprehensive coaching for National Law Universities with specialized focus on NLU Delhi.",
                  link: "/clat",
                },
                {
                  title: "IPMAT Indore & Rohtak",
                  sub: "The IIM Advantage",
                  desc: "Dedicated preparation for management entrances with 1-on-1 interview mentoring.",
                  link: "/ipmat",
                },
                {
                  title: "Integrated CUET + Christ",
                  sub: "Central University Prep",
                  desc: "All-in-one program for CUET, Christ University, and Symbiosis (SET) entrance.",
                  link: "/ipmat-cuet-christ",
                },
              ].map((item, i) => (
                <Link href={item.link} key={i} className="group">
                  <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-500 rounded-3xl overflow-hidden bg-white">
                    <CardContent className="p-10 flex flex-col h-full">
                      <span className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wide">
                        {item.sub}
                      </span>
                      <h3 className="text-2xl font-serif text-slate-900 mb-6 group-hover:text-orange-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 leading-relaxed mb-8 flex-grow">{item.desc}</p>
                      <div className="flex items-center gap-2 font-semibold text-slate-900">
                        Explore Program{" "}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why ResultPrep - Trust Pillars */}
        <section className="py-24 border-t border-slate-100">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                {
                  icon: Users2,
                  title: "Mentorship by Toppers",
                  desc: "Learn from those who have cracked AIRs in CLAT and IPMAT themselves.",
                },
                {
                  icon: ShieldCheck,
                  title: "Proven Track Record",
                  desc: "Consistently delivering the highest selection percentage in Bengaluru for 5+ years.",
                },
                {
                  icon: Award,
                  title: "IIM & NLU Focus",
                  desc: "Niche coaching specialized only for premium Law and Management institutes.",
                },
                {
                  icon: CalendarDays,
                  title: "Flexible Batches",
                  desc: "Programs for Class 9 to 12 including intensive 3-month crash courses.",
                },
              ].map((pill, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600">
                    <pill.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{pill.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{pill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Faculty Showcase Placeholder - Classy & High Trust */}
        <section id="mentors" className="py-24 bg-slate-900 text-white overflow-hidden relative scroll-mt-20">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Guided by Academic Veterans</h2>
              <p className="text-xl text-slate-400 font-light">
                Our faculty doesn't just teach; they mentor. Every student receives personalized attention from industry
                experts.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {[
                { id: 1, query: "Indian male teacher CLAT law coaching expert" },
                { id: 2, query: "Indian female teacher mathematics coaching mentor" },
                { id: 3, query: "Indian male professor IPMAT quantitative expert" },
                { id: 4, query: "Indian female mentor law entrance coaching" },
              ].map((faculty) => (
                <div key={faculty.id} className="group space-y-4">
                  <div className="aspect-[3/4] bg-slate-800 rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                    <img
                      src={`/placeholder.svg?height=600&width=450&query=${encodeURIComponent(faculty.query)}`}
                      alt={`Faculty ${faculty.id}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Senior Mentor {faculty.id}</h4>
                    <p className="text-indigo-400 text-sm">Subject Expert • 10+ Years Exp</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex justify-center">
              <Link href="/faculty">
                <Button
                  variant="outline"
                  className="border-white/20 hover:bg-white/10 rounded-full h-12 px-8 text-white bg-transparent"
                >
                  Meet all our educators
                </Button>
              </Link>
            </div>
          </div>
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        </section>

        {/* Locations Section with Map Context */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto rounded-[3rem] bg-orange-50 p-12 md:p-16 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-grow space-y-6">
                <h3 className="text-3xl font-serif text-slate-900">Visit our Headquarters</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                    <p className="text-slate-600 italic">
                      GSS Complex, 2nd Floor, Vidyaranyapura, <br />
                      Bengaluru, Karnataka 560097
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users2 className="w-5 h-5 text-orange-600" />
                    <p className="text-slate-600">Open Daily: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
                <Button className="rounded-full bg-orange-600 hover:bg-orange-700">Get Directions</Button>
              </div>
              <div className="w-full md:w-1/2 aspect-square bg-white rounded-3xl shadow-lg flex items-center justify-center border border-slate-100 relative overflow-hidden">
                <img
                  src="/resultprep-campus.jpg"
                  alt="ResultPrep Headquarters GSS Complex Bengaluru"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
