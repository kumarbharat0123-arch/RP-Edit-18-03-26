"use client"

import type React from "react"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, IndianRupee, Calendar, Award, Star, Lock, Unlock } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function PricingPage() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [mobile, setMobile] = useState("")
  const [error, setError] = useState("")

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault()

    if (mobile.length !== 10 || !/^\d+$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number")
      return
    }

    setError("")
    setIsUnlocked(true)

    // Here you would typically send this to your backend
    console.log("[v0] Mobile number captured:", mobile)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Transparent Pricing</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-4">
              Choose the program that fits your goals and timeline. All plans include personalized mentorship and
              comprehensive study material.
            </p>
            <div className="inline-block bg-orange-100 border border-orange-200 rounded-full px-4 py-2 mt-2">
              <p className="text-sm text-orange-700 font-bold">📍 All pricing is for on-campus classroom coaching</p>
            </div>
          </div>
        </section>

        {!isUnlocked ? (
          <section className="py-24">
            <div className="container mx-auto px-6">
              <Card className="max-w-lg mx-auto border-none shadow-2xl rounded-3xl bg-gradient-to-br from-white to-orange-50">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
                    <Lock className="w-10 h-10 text-orange-600" />
                  </div>
                  <h2 className="text-3xl font-serif text-slate-900 mb-4">Unlock Pricing Details</h2>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    Enter your mobile number to view our comprehensive pricing and scholarship options. We'll also send
                    you exclusive offers!
                  </p>

                  <form onSubmit={handleUnlock} className="space-y-4">
                    <div>
                      <Input
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        maxLength={10}
                        className="h-14 text-center text-lg rounded-full border-2 border-slate-200 focus:border-orange-600"
                      />
                      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-14 rounded-full bg-orange-600 hover:bg-orange-700 text-white text-lg font-bold"
                    >
                      <Unlock className="w-5 h-5 mr-2" />
                      View Pricing
                    </Button>
                  </form>

                  <p className="text-xs text-slate-500 mt-6">
                    We respect your privacy. Your number will only be used for course-related communication.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        ) : (
          <>
            {/* CLAT Programs */}
            <section className="py-24">
              <div className="container mx-auto px-6">
                <div className="mb-12">
                  <h2 className="text-4xl font-serif text-slate-900 mb-2">CLAT & AILET Programs</h2>
                  <p className="text-lg text-slate-600">For National Law University aspirants</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
                  {[
                    {
                      name: "Foundation Batch (Class 9-10)",
                      duration: "2 Years",
                      price: "₹85,000",
                      installment: "₹10,000/month EMI available",
                      features: [
                        "Early start advantage",
                        "Comprehensive syllabus coverage",
                        "Weekly mock tests",
                        "Personalized doubt sessions",
                        "Study material included",
                      ],
                      popular: false,
                    },
                    {
                      name: "Long-Term Batch (Class 11-12)",
                      duration: "2 Years",
                      price: "₹1,20,000",
                      installment: "₹12,000/month EMI available",
                      features: [
                        "Complete CLAT preparation",
                        "200+ mock tests",
                        "Interview preparation",
                        "Current affairs daily updates",
                        "Personal mentor assignment",
                        "Writing skills workshop",
                      ],
                      popular: true,
                    },
                    {
                      name: "12th Standard Batch",
                      duration: "1 Year",
                      price: "₹90,000",
                      installment: "₹15,000/quarter",
                      features: [
                        "Intensive preparation",
                        "100+ mock tests",
                        "All study materials",
                        "Weekly assessments",
                        "Doubt clearing sessions",
                      ],
                      popular: false,
                    },
                  ].map((plan, i) => (
                    <Card
                      key={i}
                      className={`border-none shadow-xl rounded-3xl relative ${
                        plan.popular ? "ring-2 ring-orange-600 scale-105" : ""
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                          <Star className="w-3 h-3 fill-white" />
                          Most Popular
                        </div>
                      )}
                      <CardContent className="p-8">
                        <div className="mb-6">
                          <h3 className="text-2xl font-serif text-slate-900 mb-2">{plan.name}</h3>
                          <div className="flex items-center gap-2 text-slate-500">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{plan.duration}</span>
                          </div>
                        </div>

                        <div className="mb-6">
                          <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                          </div>
                          <p className="text-sm text-slate-500">{plan.installment}</p>
                        </div>

                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feature, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-600">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <Link href="/book-trial">
                          <Button
                            className={`w-full h-12 rounded-full font-bold ${
                              plan.popular
                                ? "bg-orange-600 hover:bg-orange-700 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                            }`}
                          >
                            Book Free Trial
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Crash Course */}
                <div className="mt-12 max-w-6xl">
                  <Card className="border-2 border-orange-200 shadow-lg rounded-3xl bg-gradient-to-r from-orange-50 to-white">
                    <CardContent className="p-10 flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="flex-grow">
                        <h3 className="text-3xl font-serif text-slate-900 mb-3">3-Month Crash Course</h3>
                        <p className="text-lg text-slate-600 mb-4">
                          Intensive revision and test series for last-minute preparation
                        </p>
                        <ul className="space-y-2">
                          {[
                            "50+ mock tests",
                            "Topic-wise revision",
                            "Strategy sessions",
                            "Time management training",
                          ].map((f, i) => (
                            <li key={i} className="flex items-center gap-2 text-slate-600">
                              <Check className="w-4 h-4 text-orange-600" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="text-center flex-shrink-0">
                        <div className="text-5xl font-bold text-orange-600 mb-2">₹35,000</div>
                        <p className="text-sm text-slate-500 mb-4">One-time payment</p>
                        <Link href="/book-trial">
                          <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-8">
                            Enroll Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* IPMAT Programs */}
            <section className="py-24 bg-slate-50">
              <div className="container mx-auto px-6">
                <div className="mb-12">
                  <h2 className="text-4xl font-serif text-slate-900 mb-2">IPMAT & Management Programs</h2>
                  <p className="text-lg text-slate-600">For IIM aspirants</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
                  {[
                    {
                      name: "IPMAT Long-Term (Class 11-12)",
                      duration: "2 Years",
                      price: "₹1,15,000",
                      features: [
                        "Complete quantitative aptitude",
                        "Verbal ability mastery",
                        "200+ mock tests",
                        "Personal interview prep",
                        "Logical reasoning workshops",
                      ],
                    },
                    {
                      name: "IPMAT 12th Standard",
                      duration: "1 Year",
                      price: "₹85,000",
                      features: [
                        "Intensive quant training",
                        "100+ mocks",
                        "Interview coaching",
                        "Study materials",
                        "Weekly tests",
                      ],
                    },
                  ].map((plan, i) => (
                    <Card key={i} className="border-none shadow-xl rounded-3xl">
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-serif text-slate-900 mb-4">{plan.name}</h3>
                        <div className="flex items-center gap-2 text-slate-500 mb-6">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{plan.duration}</span>
                        </div>
                        <div className="text-4xl font-bold text-slate-900 mb-6">{plan.price}</div>
                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feature, j) => (
                            <li key={j} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                              <span className="text-slate-600">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Link href="/book-trial">
                          <Button className="w-full h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                            Book Free Trial
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>

            {/* Scholarships & Payment Info */}
            <section className="py-24">
              <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                  <Card className="border-none shadow-xl rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white">
                    <CardContent className="p-10">
                      <Award className="w-12 h-12 mb-6" />
                      <h3 className="text-3xl font-serif mb-4">Scholarships Available</h3>
                      <p className="text-indigo-100 mb-6 leading-relaxed">
                        We offer merit-based scholarships up to 50% for deserving students. Scholarships are awarded
                        based on entrance test performance and family income criteria.
                      </p>
                      <Button
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-indigo-600 rounded-full bg-transparent"
                      >
                        Apply for Scholarship
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-xl rounded-3xl">
                    <CardContent className="p-10">
                      <IndianRupee className="w-12 h-12 text-orange-600 mb-6" />
                      <h3 className="text-3xl font-serif text-slate-900 mb-4">Flexible Payment Plans</h3>
                      <ul className="space-y-4 text-slate-600">
                        <li className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                          <span>Interest-free EMI options available</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                          <span>Quarterly payment plans</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                          <span>10% discount on full upfront payment</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                          <span>100% refund if not satisfied after first week</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-slate-900 text-white">
              <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif mb-6">Still Have Questions?</h2>
                <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                  Our admissions counselors are ready to help you choose the right program and discuss payment options.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact">
                    <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full h-14 px-10 text-lg">
                      Talk to Counselor
                    </Button>
                  </Link>
                  <Link href="/book-trial">
                    <Button
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-slate-900 rounded-full h-14 px-10 text-lg bg-transparent"
                    >
                      Book Free Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
