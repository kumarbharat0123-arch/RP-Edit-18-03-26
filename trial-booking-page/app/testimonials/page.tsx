"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Star, User, ChevronDown } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function TestimonialsPage() {
  const [visibleCount, setVisibleCount] = useState(15)

  const googleReviews = [
    { name: "Adarsh kumar", rating: 5, date: "1 month ago", text: "Focused and practical exam preparation... teachers explain concepts clearly... study material is well planned.", initials: "AK" },
    { name: "Akhilesh Krishna", rating: 5, date: "5 months ago", text: "Promising coaching for Law... management team has experience with Supreme Court and ISRO.", initials: "AK" },
    { name: "Pranesh K", rating: 5, date: "3 months ago", text: "Committed staff to empower students... great job Chinmoy and Bharat.", initials: "PK" },
    { name: "mrinal mayank", rating: 5, date: "1 year ago", text: "Guidance from experienced professionals associated with ISRO and Harvard lecturers. Unparalleled learning experience.", initials: "MM" },
    { name: "Nagaraj B", rating: 5, date: "5 months ago", text: "Very good results and highly professional environment.", initials: "NB" },
    { name: "Ganesh a Gowda", rating: 5, date: "11 months ago", text: "Amazing facilities and excellent mentorship for competitive exams. The staff is very supportive and the environment is perfect for learning.", initials: "GG" },
    { name: "kumar shubham", rating: 5, date: "9 months ago", text: "Great place for CLAT and IPMAT preparation. Highly recommended for anyone serious about their career.", initials: "KS" },
    { name: "Umang Bansal", rating: 5, date: "9 months ago", text: "Excellent faculty and personalized attention to every student. The mentors go above and beyond.", initials: "UB" },
    { name: "Manav Umashankar", rating: 5, date: "5 months ago", text: "One of the best institutes in Bangalore for law entrance exams.", initials: "MU" },
    { name: "Kaif ali Khan", rating: 5, date: "5 months ago", text: "The study environment is very motivating and competitive.", initials: "KK" },
    { name: "Shashi Kiran", rating: 5, date: "1 year ago", text: "Experienced mentors and comprehensive study material.", initials: "SK" },
    { name: "Madhav Somani", rating: 5, date: "1 year ago", text: "The mock test series is very helpful and similar to actual exams. It helps in building confidence.", initials: "MS" },
    { name: "Adarsh Jain", rating: 5, date: "1 year ago", text: "Regular doubt clearing sessions helped me improve my weak areas.", initials: "AJ" },
    { name: "Gaurav Kumar", rating: 5, date: "1 year ago", text: "Supportive management and excellent teaching staff.", initials: "GK" },
    { name: "Abhinav Singh", rating: 5, date: "1 year ago", text: "Best coaching for management entrance exams like IPMAT.", initials: "AS" },
    { name: "Rahul Gupta", rating: 5, date: "1 year ago", text: "Structured curriculum and focus on time management.", initials: "RG" },
    { name: "Shashank Shekhar", rating: 5, date: "1 year ago", text: "Great guidance for AILET and CLAT aspirants.", initials: "SS" },
    { name: "Priyanshu Raj", rating: 5, date: "1 year ago", text: "Teachers are very approachable and clarify every single doubt.", initials: "PR" },
    { name: "Harsh Vardhan", rating: 5, date: "1 year ago", text: "Excellent environment for serious aspirants.", initials: "HV" },
    { name: "Ananya Singh", rating: 5, date: "1 year ago", text: "Highly effective teaching methodology and results calculation.", initials: "AS" },
  ]

  const visibleReviews = googleReviews.slice(0, visibleCount)
  const hasMore = visibleCount < googleReviews.length

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 9, googleReviews.length))
  }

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
        {/* Unified Hero Section */}
        <section className="bg-gradient-to-br from-orange-50/50 to-indigo-50/50 py-24 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-4">
              <h1 className="text-5xl md:text-7xl font-serif text-slate-900">Real Experiences, Real Results</h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Voices that matter. See how students and parents view their journey with ResultPrep.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div>
                <span className="text-3xl font-bold text-slate-900">4.9/5</span>
                <span className="text-slate-500 ml-2 font-medium">Average student rating across 500+ reviews</span>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid Section */}
        <section className="py-24 container mx-auto px-6 relative">
          <div className="max-w-7xl mx-auto relative pb-20 pt-8">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
              {visibleReviews.map((review, idx) => (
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

            {/* Fading Overlay & Dropdown Arrow */}
            {hasMore && (
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white via-white/95 to-transparent flex items-end justify-center pb-12 z-20">
                <button
                  onClick={handleLoadMore}
                  className="w-16 h-16 rounded-full bg-white shadow-2xl border border-slate-100 flex items-center justify-center text-slate-300 hover:text-orange-600 hover:border-orange-200 hover:shadow-orange-200/50 hover:-translate-y-2 transition-all duration-500 group animate-bounce"
                  aria-label="Load more reviews"
                >
                  <ChevronDown className="w-10 h-10 group-hover:scale-125 transition-transform" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-slate-50">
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
