import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Star, Quote, Play, User, Users } from "lucide-react"

export default function TestimonialsPage() {
  const studentTestimonials = [
    {
      name: "Aryan Malhotra",
      target: "AIR 12, IPMAT Indore",
      text: "The offline mentorship at ResultPrep was the turning point. Being in a classroom with focused peers and having instant access to faculty for doubts made all the difference. Online coaching never gave me this level of accountability.",
      rating: 5,
      type: "student",
    },
    {
      name: "Sneha Reddy",
      target: "NLSIU Bangalore, CLAT",
      text: "I tried online coaching first but couldn't stay focused. ResultPrep's classroom environment eliminated all distractions. The peer learning and group discussions during breaks helped me understand concepts I was struggling with alone.",
      rating: 5,
      type: "student",
    },
    {
      name: "Vikram Singh",
      target: "Delhi University, CUET",
      text: "The offline crash course's structured schedule forced me to be disciplined. I couldn't skip classes or procrastinate like I did with online lectures. The daily classroom routine prepared me mentally for the exam.",
      rating: 5,
      type: "student",
    },
    {
      name: "Priya Sharma",
      target: "AIR 42, CLAT",
      text: "Two years of in-person guidance at ResultPrep built my foundation from scratch. My mentor noticed my weak areas and gave me personalized offline practice sessions. That individual attention is impossible in online batch teaching.",
      rating: 5,
      type: "student",
    },
    {
      name: "Rohan Kumar",
      target: "IIM Rohtak, IPMAT",
      text: "The offline quant drills and live problem-solving sessions on the whiteboard helped me visualize shortcuts. I could never learn speed math tricks from recorded videos the way I learned in person.",
      rating: 5,
      type: "student",
    },
    {
      name: "Meera Iyer",
      target: "NALSAR Hyderabad",
      text: "Small offline batches meant I wasn't just a number. The faculty knew my name, tracked my progress weekly, and pushed me when I was slacking. Online coaching felt impersonal - this felt like mentorship.",
      rating: 5,
      type: "student",
    },
  ]

  const parentTestimonials = [
    {
      name: "Mrs. Sharma",
      relation: "Mother of Aditi (AIR 15, CLAT)",
      text: "ResultPrep's offline coaching brought structure to Aditi's routine. Unlike online classes where she'd get distracted, the physical classroom ensured focus. The faculty's personal attention and our regular parent-teacher meetings gave us confidence in her preparation.",
      rating: 5,
    },
    {
      name: "Mr. Reddy",
      relation: "Father of Karthik (IIM Indore)",
      text: "We tried online coaching first, but Karthik wasn't disciplined enough at home. ResultPrep's offline environment changed everything. Fixed timings, classroom discipline, and peer competition motivated him to take preparation seriously.",
      rating: 5,
    },
    {
      name: "Mrs. Patel",
      relation: "Mother of Anjali (AIR 24, IPMAT)",
      text: "The offline coaching model ensured Anjali wasn't glued to screens all day. Real classrooms, face-to-face doubt sessions, and group study culture made learning healthier and more effective than online alternatives.",
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: "Why is offline coaching better than online for CLAT/IPMAT?",
      answer:
        "Offline coaching provides a distraction-free environment, immediate doubt clarification, peer learning opportunities, and structured discipline that's hard to maintain at home. Students in physical classrooms benefit from real-time faculty interaction, competitive peer groups, and enforced routines that build exam temperament. Online platforms can't replicate the accountability and focus of in-person mentorship.",
    },
    {
      question: "What if I can't attend offline classes every day?",
      answer:
        "While we strongly recommend regular in-person attendance for best results, we understand emergencies arise. We provide recorded backup lectures for missed classes, but our pedagogy is designed around live classroom interaction. Students who attend offline consistently show significantly better retention and performance.",
    },
    {
      question: "Do offline batches have maximum student limits?",
      answer:
        "Yes, we maintain strict batch sizes of 12-20 students depending on the program. This ensures every student gets personalized attention from faculty and mentors can track individual progress. Small offline batches are core to our teaching philosophy - we're not a mass coaching factory.",
    },
    {
      question: "Can I visit the campus before enrolling?",
      answer:
        "We encourage campus visits. You can book a free trial class, meet our faculty, interact with current students, and experience our offline learning environment firsthand. Most parents and students make their decision after seeing our classrooms and teaching methodology in action.",
    },
    {
      question: "What is the daily offline class schedule like?",
      answer:
        "Our offline programs run Monday to Saturday with 4-6 hours of classroom teaching depending on the batch. Mornings are for concept building, afternoons for doubt sessions and practice. We also have weekend mock tests followed by detailed offline analysis sessions. The structured routine mimics exam discipline.",
    },
    {
      question: "Do you offer scholarships for offline coaching?",
      answer:
        "Yes, we offer merit-based scholarships up to 50% for deserving students. Scholarships are awarded based on performance in our entrance test and family income criteria. We also provide flexible EMI options to make quality offline coaching accessible.",
    },
    {
      question: "How do offline mock tests work?",
      answer:
        "All our mock tests are conducted offline at our campus in a simulated exam environment. This helps students build exam temperament, manage time pressure, and practice in test-like conditions. Post-test, we conduct in-person analysis sessions where faculty discusses common mistakes and improvement strategies.",
    },
    {
      question: "What makes your offline faculty different?",
      answer:
        "Our offline faculty comprises NLU and IIM alumni with 10+ years of teaching experience. Unlike online platforms with rotating instructors, our teachers know each student personally, track progress weekly, and provide customized offline guidance based on individual strengths and weaknesses.",
    },
    {
      question: "Can I switch from online coaching to your offline program mid-year?",
      answer:
        "Yes, many students join us mid-preparation after struggling with online coaching's self-discipline challenges. We conduct an assessment to understand your current level and integrate you into the appropriate offline batch. Most switchers show 30-40% improvement within 2-3 months.",
    },
    {
      question: "Do you provide offline study materials?",
      answer:
        "Yes, all study materials are provided in printed format for offline use. We believe reducing screen time aids retention. Students receive comprehensive books, worksheets, and practice sets. We also have a physical library at our campus with previous years' papers and reference materials.",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Success Stories</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Hear from our successful students and their parents about their journey to top NLUs and IIMs
            </p>
          </div>
        </section>

        {/* Student Testimonials */}
        <section className="py-24 container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-serif text-slate-900 mb-2 text-center">What Our Students Say</h2>
            <p className="text-lg text-slate-600 text-center">Real feedback from rank holders</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {studentTestimonials.map((t, idx) => (
              <Card key={idx} className="border-none shadow-xl rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                    <User className="w-6 h-6 text-orange-600" />
                  </div>
                  <Quote className="w-8 h-8 text-orange-200 mb-4" />
                  <div className="flex mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">{t.text}</p>
                  <div className="border-t border-slate-100 pt-4">
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-sm text-orange-600 font-medium">{t.target}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Parent Testimonials */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="mb-12 text-center">
              <h2 className="text-4xl font-serif text-slate-900 mb-2">What Parents Say</h2>
              <p className="text-lg text-slate-600">Trusted by families across India</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {parentTestimonials.map((t, idx) => (
                <Card key={idx} className="border-none shadow-xl rounded-3xl bg-white">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="flex mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-slate-700 italic mb-6 leading-relaxed">{t.text}</p>
                    <div className="border-t border-slate-100 pt-4">
                      <div className="font-bold text-slate-900">{t.name}</div>
                      <div className="text-sm text-indigo-600 font-medium">{t.relation}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Video Testimonials</h2>
              <p className="text-xl text-slate-400">Watch our toppers share their success journey</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="aspect-video bg-slate-800 rounded-3xl relative overflow-hidden group border border-slate-700 hover:border-orange-500 transition-all">
                <iframe
                  src="https://www.youtube.com/embed/zCdiR764gKQ"
                  title="Student Success Story"
                  className="w-full h-full rounded-3xl"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {[
                { title: "Parent Testimonial", subtitle: "Mr. Reddy on his son's IIM journey" },
                { title: "IPMAT Success Story", subtitle: "Rohan's tips for quant aptitude" },
                { title: "Foundation Batch Experience", subtitle: "Priya on 2-year preparation" },
              ].map((video, idx) => (
                <div
                  key={idx}
                  className="aspect-video bg-slate-800 rounded-3xl relative overflow-hidden group cursor-pointer border border-slate-700 hover:border-orange-500 transition-all"
                >
                  <img
                    src={`/placeholder.svg?height=720&width=1280&query=Indian ${idx === 0 ? "parent testimonial coaching" : "student success story CLAT IPMAT"}`}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-t from-slate-900/80 to-transparent">
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/20 mb-4">
                      <Play className="w-7 h-7 text-white fill-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{video.title}</h3>
                    <p className="text-slate-400 text-sm">{video.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-serif text-slate-900 mb-4">Frequently Asked Questions</h2>
                <p className="text-lg text-slate-600">Get answers to common questions about our programs</p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-slate-200">
                    <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-orange-600 transition-colors text-lg py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed text-base pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-orange-600 to-indigo-600 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-serif mb-6">Ready to Start Your Success Story?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of students who achieved their dreams with ResultPrep's proven methodology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/book-trial">
                <button className="bg-white text-orange-600 hover:bg-orange-50 px-8 h-14 rounded-full font-bold text-lg transition-all shadow-xl">
                  Book Free Trial Class
                </button>
              </a>
              <a href="/contact">
                <button className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 h-14 rounded-full font-bold text-lg transition-all bg-transparent">
                  Talk to Counselor
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
