import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Heart, Users, TrendingUp, BookOpen, Star, ExternalLink, Linkedin, Mail } from "lucide-react"

export default function AboutPage() {
  const googleReviews = [
    { name: "Adarsh kumar", rating: 5, date: "1 month ago", text: "Focused and practical exam preparation... teachers explain concepts clearly... study material is well planned.", initials: "AK" },
    { name: "Akhilesh Krishna", rating: 5, date: "5 months ago", text: "Promising coaching for Law... management team has experience with Supreme Court and ISRO.", initials: "AK" },
    { name: "Pranesh K", rating: 5, date: "3 months ago", text: "Committed staff to empower students... great job Chinmoy and Bharat.", initials: "PK" },
    { name: "mrinal mayank", rating: 5, date: "1 year ago", text: "Guidance from experienced professionals associated with ISRO and Harvard lecturers. Unparalleled learning experience.", initials: "MM" },
    { name: "Nagaraj B", rating: 5, date: "5 months ago", text: "Very good results and highly professional environment.", initials: "NB" },
    { name: "Ganesh a Gowda", rating: 5, date: "11 months ago", text: "Amazing facilities and excellent mentorship for competitive exams. The staff is very supportive and the environment is perfect for learning.", initials: "GG" },
  ]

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
                Founded in 2023, ResultPrep has been on a mission to democratize access to India's premier Law and
                Management institutions through personalized mentorship and strategic coaching.
              </p>
            </div>
          </div>
        </section>

        {/* Offline Philosophy Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center justify-center max-w-6xl mx-auto">
              {/* Left Content */}
              <div className="flex-1 flex flex-col py-6 max-w-2xl">
                <div className="mb-12">
                  <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 leading-tight">Our Philosophy: <span className="text-orange-600">Offline First</span></h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    In an era of online everything, we remain proudly committed to in-person, classroom-based coaching.
                    Why? Because competitive exams demand focused preparation, peer interaction, and real-time mentorship
                    that no screen can replicate.
                  </p>
                </div>

                {/* Vertical Stats with Progress Bars */}
                <div className="space-y-8">
                  {/* Stat 1 */}
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-slate-800 font-semibold text-lg">Classroom Attendance Rate</span>
                      <span className="text-2xl font-black text-indigo-600">95%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ width: '95%' }}></div>
                    </div>
                  </div>

                  {/* Stat 2 */}
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-slate-800 font-semibold text-lg">Avg. Score Boost vs Online</span>
                      <span className="text-2xl font-black text-orange-600">40%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 rounded-full transition-all duration-1000" style={{ width: '40%' }}></div>
                    </div>
                  </div>

                  {/* Stat 3 */}
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-slate-800 font-semibold text-lg">Online Distractions</span>
                      <span className="text-2xl font-black text-emerald-600">Zero</span>
                    </div>
                    <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Image (Smaller Vertically Rectangular) */}
              <div className="w-full md:w-[320px] lg:w-[380px] shrink-0">
                <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-xl bg-slate-100">
                  <img
                    src="/School.png"
                    alt="ResultPrep offline classroom with Indian students"
                    className="w-full h-full object-cover"
                  />
                </div>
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
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-12">
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-md shrink-0 border-4 border-slate-50">
                  <img
                    src="/Mr. Bharat Singh.jpg"
                    alt="Mr. Bharat Singh"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-2">Director's Message</h2>
                  <p className="text-slate-500 font-medium">Mr. Bharat Singh, Founder & Director</p>
                </div>
              </div>
              <div className="space-y-6">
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
                <div className="flex flex-wrap items-center justify-center gap-4 pt-6 mt-6 border-t border-slate-100">
                  <a href="https://www.linkedin.com/in/bharatksn/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#0077b5] text-[#0077b5] bg-white hover:bg-black hover:border-black hover:text-white transition-all duration-300 font-medium text-sm shadow-sm hover:shadow-md">
                    <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    Connect on LinkedIn
                  </a>
                  <a href="mailto:bharatsinghlegal@gmail.com" className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#ea4335] text-[#ea4335] bg-white hover:bg-black hover:border-black hover:text-white transition-all duration-300 font-medium text-sm shadow-sm hover:shadow-md">
                    <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    Send an Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Achievements Timeline */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left: Timeline */}
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-serif mb-16">Our Journey</h2>
                  <div className="space-y-12">
                    {[
                      {
                        year: "2023",
                        title: "Founded in Bengaluru",
                        desc: "Started with a single batch of 12 CLAT aspirants.",
                      },
                      {
                        year: "2024",
                        title: "First AIR Achievement",
                        desc: "Our students secured All India Ranks in CLAT, AILET etc. marking our breakthrough.",
                      },
                      {
                        year: "2025",
                        title: "Expanded to IPMAT & Management",
                        desc: "Launched specialized programs for IIM entrance preparation.",
                      },
                      {
                        year: "2026",
                        title: "250+ Selections",
                        desc: "With a proven track record of success, ResultPrep consistently delivers results across top competitive exams.",
                      },
                    ].map((milestone, i) => (
                      <div key={i} className="flex gap-8 items-start group">
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 rounded-2xl bg-orange-600 flex items-center justify-center font-bold text-xl group-hover:scale-110 group-hover:bg-orange-500 transition-all duration-300">
                            {milestone.year}
                          </div>
                        </div>
                        <div className="pt-2">
                          <h3 className="text-2xl font-serif mb-2 group-hover:text-orange-400 transition-colors">{milestone.title}</h3>
                          <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{milestone.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Rocket Image */}
                <div className="hidden lg:flex justify-center items-center relative py-20">
                  <div className="relative group perspective-1000">
                    <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full animate-pulse transition-all duration-700 group-hover:bg-indigo-500/40 group-hover:blur-[150px]" />
                    <div className="relative z-10 transform-gpu transition-all duration-1000 ease-out 
                                  group-hover:-translate-y-24 group-hover:scale-110 group-hover:rotate-2">
                      <img
                        src="/rocket.png"
                        alt="Success Rocket"
                        className="w-[400px] h-auto object-contain drop-shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all duration-700
                                   group-hover:drop-shadow-[0_0_50px_rgba(249,115,22,0.8)]"
                      />

                      {/* Interactive Smoke/Exhaust Particles */}
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full h-32 flex justify-center items-center">
                        <div className="w-24 h-24 bg-gradient-to-t from-orange-500/40 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-bounce" />
                        <div className="absolute bottom-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-150" />
                      </div>
                    </div>

                    {/* Background floating specs */}
                    <div className="absolute top-0 right-0 w-4 h-4 bg-orange-500/30 rounded-full blur-sm animate-float opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-20 left-10 w-6 h-6 bg-indigo-500/20 rounded-full blur-md animate-float-delayed opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 relative overflow-hidden bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-slate-900 mb-4">Testimonials</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Our testimonials reflect the real experiences and honest journeys of students who trusted ResultPrep. They highlight consistent guidance, concept clarity, and the confidence students gained on their path to success.
              </p>
            </div>

            <div className="max-w-7xl mx-auto relative pb-20 pt-8">
              <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
                {googleReviews.map((review, idx) => (
                  <div key={idx} className="break-inside-avoid group cursor-default mb-16 pt-8">
                    <div className="relative">
                      {/* Floating Initials Badge */}
                      <div className="absolute -top-6 left-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-indigo-600 p-[2px] shadow-xl transform group-hover:-translate-y-2 transition-transform duration-500 z-10">
                        <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center text-slate-800 font-bold text-lg">
                          {review.initials}
                        </div>
                      </div>

                      {/* Speech Bubble Card */}
                      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] p-8 pt-12 transition-all duration-500 relative">
                        {/* Decorative Background Quote */}
                        <span className="absolute top-6 right-8 text-8xl font-serif text-slate-50 select-none pointer-events-none opacity-50 group-hover:text-orange-50 transition-colors">"</span>

                        <div className="flex mb-6">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>

                        <p className="text-slate-600 text-[15px] leading-relaxed italic relative z-10 mb-8">
                          {review.text}
                        </p>

                        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                            <div className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">{review.date}</div>
                          </div>
                          <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100">
                            <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-3" />
                            <span className="text-[10px] text-slate-400 font-bold tracking-tighter">VERIFIED</span>
                          </div>
                        </div>

                        {/* Speech Bubble Pointer */}
                        <div className="absolute -bottom-3 left-12 w-6 h-6 bg-white border-r border-b border-slate-100 rotate-45 rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fading Overlay & See All Button */}
              <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent flex items-end justify-center pb-4 z-20 pointer-events-none">
                <a
                  href="https://www.google.com/search?q=resultprep+bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto flex items-center gap-3 bg-white border border-slate-200 shadow-xl px-8 py-4 rounded-full text-lg font-bold text-slate-800 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-indigo-100/50 hover:-translate-y-1 transition-all group"
                >
                  <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-4 object-contain" />
                  See all Reviews
                  <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div >
  )
}
