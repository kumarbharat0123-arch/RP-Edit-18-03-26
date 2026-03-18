import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, Award, ShieldCheck, Users2, CalendarDays, MapPin, Quote, Trophy } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HomeReviewsSlider } from "@/components/home-reviews-slider"
import { HomeStudentsSlider } from "@/components/home-students-slider"

// Added specific sections for video testimonials, faculty highlights, and a structured trust-building narrative.

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main className="flex-grow">
        <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-indigo-50">
          <div className="container mx-auto px-6 relative z-10">
            {/* Centered, attractive admissions badge */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white shadow-xl shadow-orange-500/20 border border-white/20 sm:w-auto">
                <span className="flex h-2.5 w-2.5 rounded-full bg-white animate-pulse shadow-[0_0_10px_rgba(255,255,255,1)] shrink-0" />
                <span className="font-bold tracking-wide text-sm md:text-base">
                  Offline Classroom Coaching • Admissions Open 2026-27
                </span>
                <Link href="/book-trial">
                  <span className="hidden sm:inline-block ml-3 bg-white/20 hover:bg-white hover:text-orange-600 transition-colors duration-300 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest backdrop-blur-sm shadow-sm cursor-pointer border border-white/30">
                    Enroll Now
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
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
                        className="bg-transparent border-2 border-black hover:bg-blue-600 hover:border-blue-600 text-black hover:text-white px-10 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-blue-200 duration-300 w-full sm:w-auto"
                      >
                        Book a Free Trial Class
                      </Button>
                    </Link>
                    <a href="#why-offline">
                      <Button
                        variant="outline"
                        size="lg"
                        className="bg-transparent border-2 border-black hover:bg-blue-600 hover:border-blue-600 text-black hover:text-white px-8 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-blue-200 duration-300 w-full sm:w-auto"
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
                        className="bg-transparent border-2 border-black hover:bg-blue-600 hover:border-blue-600 text-black hover:text-white px-8 h-14 text-lg rounded-full transition-all shadow-xl hover:-translate-y-1 hover:shadow-blue-200 duration-300"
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
                    src="/Classroom.png"
                    alt="ResultPrep classroom environment"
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

        {/* Real Stories, Extraordinary Results Section */}
        <section className="py-24 bg-gradient-to-br from-white to-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto space-y-6 relative z-10">
              <span className="text-orange-600 font-bold uppercase tracking-widest text-xs block mb-2">
                Hall of Excellence
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                Real Stories, <br />
                <span className="text-slate-900">Extraordinary Results.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Meet the faces of success. Discover how our students transformed their potential into top ranks in CLAT and AILET through focused, offline preparation.
              </p>
            </div>

            <HomeStudentsSlider />

            <div className="text-center mt-4 relative z-10">
              <Link href="/results">
                <Button className="rounded-full px-8 h-12 bg-orange-600 hover:bg-black text-white shadow-md hover:shadow-lg transition-all font-semibold">
                  Know More
                </Button>
              </Link>
            </div>

            {/* Decorative background blur element */}
            <div className="absolute inset-0 bg-orange-300/10 rounded-full blur-[120px] -z-10 w-[80%] h-[80%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-6">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Real Experiences, Real Results</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Voices that matter. See how students and parents view their journey with ResultPrep.
              </p>
            </div>

            <div className="max-w-7xl mx-auto relative pb-8 pt-0">
              <HomeReviewsSlider />

              <div className="text-center mt-4">
                <Link href="/testimonials">
                  <Button
                    className="rounded-full px-8 h-12 bg-orange-600 hover:bg-black text-white shadow-md hover:shadow-lg transition-all font-semibold"
                  >
                    Read all Reviews
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Offline is Better Section - Re-applying Redesign for Compactness */}
        <section id="why-offline" className="py-20 bg-white scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
                  The ResultPrep Difference
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                  Why Offline Beats <span className="text-orange-600 italic">Online Coaching</span>
                </h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Nothing replaces the focused environment, peer interaction, and real-time mentorship of a physical classroom.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {[
                  {
                    icon: "🎯",
                    title: "Zero Distractions",
                    desc: "No social media, no tabs, no notifications. A classroom environment designed for deep focus and maximum retention.",
                    advantage: "100% Focused Environment",
                    colorTheme: "blue",
                    bgHover: "hover:bg-blue-50/50",
                    borderHover: "hover:border-blue-300",
                    iconColor: "text-blue-600",
                    iconBg: "group-hover:bg-blue-600 group-hover:text-white",
                    titleColor: "group-hover:text-blue-600",
                    tagBg: "bg-blue-100/80 border-blue-200 text-blue-700",
                    dotColor: "bg-blue-500",
                    shadow: "hover:shadow-blue-900/10",
                  },
                  {
                    icon: "🤝",
                    title: "Peer Learning",
                    desc: "Learn from batchmates, participate in live discussions, and build healthy competitive spirit that drives excellence.",
                    advantage: "Collaborative Dynamics",
                    colorTheme: "green",
                    bgHover: "hover:bg-emerald-50/50",
                    borderHover: "hover:border-emerald-300",
                    iconColor: "text-emerald-600",
                    iconBg: "group-hover:bg-emerald-600 group-hover:text-white",
                    titleColor: "group-hover:text-emerald-600",
                    tagBg: "bg-emerald-100/80 border-emerald-200 text-emerald-700",
                    dotColor: "bg-emerald-500",
                    shadow: "hover:shadow-emerald-900/10",
                  },
                  {
                    icon: "⏱️",
                    title: "Structured Discipline",
                    desc: "Fixed schedules and mandatory attendance build exam temperament and essential time management skills.",
                    advantage: "Enforced Accountability",
                    colorTheme: "purple",
                    bgHover: "hover:bg-purple-50/50",
                    borderHover: "hover:border-purple-300",
                    iconColor: "text-purple-600",
                    iconBg: "group-hover:bg-purple-600 group-hover:text-white",
                    titleColor: "group-hover:text-purple-600",
                    tagBg: "bg-purple-100/80 border-purple-200 text-purple-700",
                    dotColor: "bg-purple-500",
                    shadow: "hover:shadow-purple-900/10",
                  },
                  {
                    icon: "👨‍🏫",
                    title: "Live Faculty Interaction",
                    desc: "Raise your hand and get instant answers. No waiting in chat queues or struggling alone with complex concepts.",
                    advantage: "Immediate Clarification",
                    colorTheme: "orange",
                    bgHover: "hover:bg-amber-50/50",
                    borderHover: "hover:border-amber-300",
                    iconColor: "text-orange-600",
                    iconBg: "group-hover:bg-orange-600 group-hover:text-white",
                    titleColor: "group-hover:text-orange-600",
                    tagBg: "bg-orange-100/80 border-orange-200 text-orange-700",
                    dotColor: "bg-orange-500",
                    shadow: "hover:shadow-orange-900/10",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`group bg-slate-50 p-8 rounded-[2rem] border-2 border-slate-100 transition-all duration-500 hover:shadow-2xl ${item.bgHover} ${item.borderHover} hover:-translate-y-2 cursor-pointer ${item.shadow}`}
                  >
                    <div className="flex items-start gap-6">
                      <div className={`text-4xl bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-500 border border-slate-100 ${item.iconBg}`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-2xl font-bold text-slate-900 mb-2 transition-colors duration-300 ${item.titleColor}`}>
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed mb-6 text-base group-hover:text-slate-800 transition-colors">
                          {item.desc}
                        </p>
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider shadow-sm transition-colors ${item.tagBg}`}>
                          <span className={`w-2 h-2 rounded-full animate-pulse ${item.dotColor}`} />
                          Offline Wins: {item.advantage}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative mt-20 group">
                {/* Background Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl -z-10 group-hover:bg-orange-600/20 transition-colors duration-700" />
                <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl -z-10 group-hover:bg-indigo-600/20 transition-colors duration-700" />

                <div className="relative overflow-hidden rounded-[3.5rem] bg-slate-900 border border-white/10 shadow-2xl flex flex-col min-h-[420px]">
                  {/* Main Content Row */}
                  <div className="flex flex-col lg:flex-row items-center w-full">
                    {/* Text/Stat Content Area (60%) */}
                    <div className="w-full lg:w-3/5 p-8 lg:p-12 relative z-10 flex flex-col justify-center">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100/10 border border-orange-500/20 text-orange-500 text-xs font-black mb-8 tracking-[0.2em] uppercase">
                        Classroom Performance Metrics
                      </div>

                      <div className="relative mb-6">
                        <div className="absolute -left-16 top-0 text-[10rem] font-black text-white/5 leading-none select-none -z-10 group-hover:text-orange-500/10 transition-colors duration-700">
                          40
                        </div>
                        <h3 className="text-4xl md:text-5xl font-serif text-white leading-[1.1]">
                          <span className="text-orange-500 block mb-2 font-sans font-black">40% Boost</span>
                          <span className="text-slate-400">in student mock scores</span>
                        </h3>
                      </div>

                      <p className="text-lg text-slate-400 leading-relaxed max-w-lg mb-6">
                        Experience the measurable difference of <strong className="text-white">focused offline environments</strong>.
                        Our students consistently outperform their peers within the first quarter of joining.
                      </p>

                      <div className="grid grid-cols-2 gap-8 mb-8 border-t border-white/10 pt-8">
                        <div className="space-y-2">
                          <div className="text-3xl font-black text-orange-500">3 Months</div>
                          <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Average Turnaround</div>
                        </div>
                        <div className="space-y-2">
                          <div className="text-3xl font-black text-white">1:1 Prep</div>
                          <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">Strategy Sessions</div>
                        </div>
                      </div>

                      <Link href="/book-trial">
                        <Button
                          size="lg"
                          className="bg-orange-600 hover:bg-white text-white hover:text-slate-900 px-10 h-14 text-base rounded-2xl transition-all shadow-xl hover:-translate-y-1 duration-300 w-full sm:w-auto font-black flex items-center justify-center gap-4 group/cta"
                        >
                          Book Free Trial
                          <ArrowRight className="w-5 h-5 group-hover/cta:translate-x-2 transition-transform" />
                        </Button>
                      </Link>
                    </div>

                    {/* Overlapping Image Area (40%) */}
                    <div className="w-full lg:w-2/5 relative overflow-visible flex items-center justify-center lg:justify-end pr-0 lg:pr-12 bg-slate-800 lg:bg-transparent">
                      <div className="relative w-72 lg:w-96 aspect-square lg:-mr-12 group-hover:-translate-x-4 transition-transform duration-700 ease-out py-8 lg:py-0">
                        {/* Floating Dynamic Color Panel behind image */}
                        <div className="absolute top-0 -left-6 w-full h-full bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-fuchsia-500/20 rounded-[3rem] -z-10 group-hover:rotate-6 group-hover:shadow-[0_0_50px_rgba(99,102,241,0.3)] transition-all duration-700" />

                        {/* Main Image Container - Absolute Square */}
                        <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-slate-900 relative">
                          <img
                            src="/Classroom 2.jpg"
                            alt="Modern classroom environment"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500" />

                          {/* Interactive "Focus" Badge */}
                          <div className="absolute top-6 right-6 bg-slate-900/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-lg border border-white/10 animate-pulse">
                            <div className="flex items-center gap-2">
                              <span className="h-2 w-2 rounded-full bg-red-500" />
                              <span className="text-sm font-bold text-white tracking-tight uppercase">Proven Success</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Programs - Relocated to follow metrics */}
        <section className="py-24 bg-[#F8F9FA]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16 gap-6">
              <div className="max-w-3xl">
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
                      <div className="mt-auto flex justify-center pt-4">
                        <div className="inline-flex items-center px-8 py-3 rounded-full bg-transparent border-2 border-black group-hover:bg-blue-600 group-hover:border-blue-600 text-black group-hover:text-white transition-all duration-300 font-bold whitespace-nowrap shadow-lg group-hover:shadow-xl group-hover:-translate-y-1 group-hover:shadow-blue-200">
                          Explore Program
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="mentors" className="py-24 bg-indigo-950 text-white overflow-hidden relative scroll-mt-20">
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Guided by Academic Veterans</h2>
              <p className="text-xl text-slate-400 font-light">
                Our faculty doesn't just teach; they mentor. Every student receives personalized attention from industry
                experts.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {[
                { id: 1, name: "Mr. B. Srinivas", role: "Faculty • Quantitative Aptitude", photo: "/Mr. B. Srinivas.png" },
                { id: 2, name: "Mr. Rajat Tanwar", role: "Faculty • Legal Aptitude", photo: "/Mr. Rajat Tanwar.jpg" },
                { id: 3, name: "Mr. Bharat Singh", role: "Faculty • Legal & Logical Reasoning", photo: "/Mr. Bharat Singh.jpg" },
                { id: 5, name: "Mr. Quasain Akram", role: "Faculty • English Comprehension", photo: "/Mr. Quassain Akram.jpg" },
              ].map((faculty) => (
                <div key={faculty.id} className="group space-y-4 w-full max-w-[160px] md:max-w-[220px]">
                  <div className="aspect-[3/4] bg-slate-800 rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                    <img
                      src={faculty.photo}
                      alt={faculty.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-lg text-white">{faculty.name}</h4>
                    <p className="text-indigo-400 text-sm font-medium">{faculty.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex justify-center">
              <Link href="/faculty">
                <Button
                  className="rounded-full px-8 h-12 bg-orange-600 hover:bg-black text-white shadow-md hover:shadow-lg transition-all font-semibold"
                >
                  Meet all our Educators
                </Button>
              </Link>
            </div>
          </div>
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        </section>

        {/* Student Journey Flow Section - Relocated to follow Mentors */}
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
                  size="lg"
                  className="bg-orange-600 hover:bg-slate-900 text-white px-10 h-14 text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-orange-100"
                >
                  View Detailed Class Schedule
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why ResultPrep - Trust Pillars Redesigned (Dark Prestige) */}
        <section className="py-24 bg-slate-900 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                The ResultPrep Advantage
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 font-medium">
                Why Students Trust Our <span className="text-orange-500 italic">Offline Campus</span>
              </h2>
              <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Users2,
                  title: "Mentorship by Toppers",
                  desc: "Learn from those who have cracked AIRs in CLAT and IPMAT themselves.",
                  color: "text-orange-400",
                  glow: "group-hover:shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)]",
                },
                {
                  icon: ShieldCheck,
                  title: "Proven Track Record",
                  desc: "Consistently delivering the highest selection percentage in Bengaluru for 5+ years.",
                  color: "text-indigo-400",
                  glow: "group-hover:shadow-[0_0_30px_-5px_rgba(129,140,248,0.3)]",
                },
                {
                  icon: Award,
                  title: "IIM & NLU Focus",
                  desc: "Niche coaching specialized only for premium Law and Management institutes.",
                  color: "text-emerald-400",
                  glow: "group-hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.3)]",
                },
                {
                  icon: CalendarDays,
                  title: "Flexible Batches",
                  desc: "Programs for Class 9 to 12 including intensive 3-month crash courses.",
                  color: "text-blue-400",
                  glow: "group-hover:shadow-[0_0_30px_-5px_rgba(96,165,250,0.3)]",
                },
              ].map((pill, i) => (
                <div
                  key={i}
                  className={`group bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 hover:border-white/20 transition-all duration-500 hover:-translate-y-3 flex flex-col items-center text-center ${pill.glow}`}
                >
                  <div className={`w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 border border-white/5 group-hover:border-white/20 ${pill.color}`}>
                    <pill.icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">{pill.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-lg font-light">{pill.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Unified Campus & Headquarters Section - Ultra-Compact */}
        <section className="py-16 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="bg-white p-8 md:p-14 rounded-[3rem] shadow-xl border border-slate-100 relative overflow-hidden group">
              {/* Subtle background accents */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/50 rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl -ml-32 -mb-32" />

              {/* Top Row: Visual & Intro (Ultra-Balanced) */}
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center mb-6">
                <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-50 group-hover:scale-[1.01] transition-transform duration-700">
                  <img
                    src="/School Student.png"
                    alt="ResultPrep Student Achievement"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">
                    Our Physical Presence
                  </span>
                  <h3 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
                    Experience the <br />
                    <span className="text-orange-600">Classroom Advantage</span>
                  </h3>
                  <p className="text-xl text-slate-600 leading-relaxed font-light">
                    Visit our headquarters to meet our faculty and see why students who switch to offline coaching
                    with us see an average <span className="font-bold text-slate-900">40% improvement</span> in scores.
                  </p>
                </div>
              </div>

              {/* Precise Horizontal Separator */}
              <div className="relative z-10 w-full h-px bg-slate-100 mb-6" />

              {/* Bottom Section: 2x2 Information Grid - Ultra-Compact & Interactive */}
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  {/* Row 1: Location & Hours (Smaller, Interactive, Centered) */}
                  <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-slate-50/50 border border-slate-100 hover:border-orange-200 hover:bg-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg mb-1">Our Headquarters</p>
                      <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                        GSS Complex, 2nd Floor, Vidyaranyapura, <br />
                        Bengaluru, Karnataka 560097
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center text-center p-4 rounded-3xl bg-slate-50/50 border border-slate-100 hover:border-indigo-200 hover:bg-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mb-4">
                      <Users2 className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg mb-1">Operational Hours</p>
                      <p className="text-slate-600 text-sm lg:text-base">Open Daily: <span className="text-slate-900 font-semibold">10:00 AM - 7:00 PM</span></p>
                      <p className="text-slate-500 text-sm lg:text-base mt-1">(Counselors available for walk-ins)</p>
                    </div>
                  </div>

                  {/* Row 2: Primay & Secondary CTAs (Smaller & Centered) */}
                  <div className="flex justify-center">
                    <Link href="/book-trial" className="w-full max-w-[280px]">
                      <Button
                        size="lg"
                        className="w-full bg-orange-600 hover:bg-slate-900 text-white px-6 h-12 text-base rounded-full shadow-lg shadow-orange-100 hover:-translate-y-1 transition-all duration-300 font-bold"
                      >
                        Book a Campus Visit
                      </Button>
                    </Link>
                  </div>

                  <div className="flex justify-center">
                    <Link
                      href="https://www.google.com/maps?sca_esv=72595ab23592d5f0&sxsrf=ANbL-n4se0rqqiRzkm_ykDqZJAnciUoHPg:1771877458658&iflsig=AFdpzrgAAAAAaZzCYlkFkY9JaLVv8dyzrcLBzlXunZmu&uact=5&gs_lp=Egdnd3Mtd2l6GgIYAiIKcmVzdWx0cHJlcDIKECMYgAQYJxiKBTIEECMYJzIEECMYJzIIEAAYgAQYogQyBRAAGO8FMgUQABjvBUjaF1DBCljCFXABeACQAQCYAZMBoAGAC6oBBDAuMTC4AQPIAQD4AQGYAgugAq8LqAIKwgIHECMYJxjqAsICDRAjGPAFGCcYyQIY6gLCAgoQIxgnGOoCGIsDwgIQECMY8AUYgAQYJxjJAhiKBcICCxAAGIAEGLEDGIMBwgIFEC4YgATCAg4QABiABBixAxiDARiKBcICDhAuGIAEGLEDGNEDGMcBwgIFEAAYgATCAggQABiABBixA8ICCxAAGIAEGJIDGIoFwgIHEAAYgAQYCsICCRAAGIAEGAoYC5gDCfEFLuWLanFfEdOSBwQxLjEwoAeYV7IHBDAuMTC4B6ULwgcHMC44LjIuMcgHIIAIAA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KZFDcD72I647MfVO-F5Sqctr&daddr=2nd+Floor,+GSS+Complex,+601,+16th+Cross+Rd,+HMT+Layout+4th+Block,+Vidyaranyapura,+Bengaluru,+Karnataka+560097"
                      target="_blank"
                      className="w-full max-w-[280px]"
                    >
                      <Button
                        size="lg"
                        className="w-full bg-blue-600 hover:bg-slate-900 text-white px-6 h-12 text-base rounded-full hover:-translate-y-1 transition-all duration-300 font-bold"
                      >
                        Get Directions
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>






      </main>
      <Footer />
    </div >
  )
}
