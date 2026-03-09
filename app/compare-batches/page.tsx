"use client"

import { useState, Fragment } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, X, Calendar, Users } from "lucide-react"
import Link from "next/link"

export default function CompareBatchesPage() {
  const [selectedProgram, setSelectedProgram] = useState("clat")

  const batchComparison = {
    clat: [
      {
        name: "Foundation (Class 9-10)",
        duration: "2 Years",
        batchSize: "15-20",
        features: {
          "Early conceptual clarity": true,
          "Weekly mock tests": true,
          "Daily classes": true,
          "Current affairs coverage": true,
          "Interview preparation": false,
          "Personal mentor": true,
          "Study material": true,
          "Doubt sessions": true,
        },
        bestFor: "Students starting early preparation",
      },
      {
        name: "Long-Term (Class 11-12)",
        duration: "2 Years",
        batchSize: "12-15",
        features: {
          "Early conceptual clarity": true,
          "Weekly mock tests": true,
          "Daily classes": true,
          "Current affairs coverage": true,
          "Interview preparation": true,
          "Personal mentor": true,
          "Study material": true,
          "Doubt sessions": true,
        },
        bestFor: "Serious aspirants seeking comprehensive prep",
        popular: true,
      },
      {
        name: "12th Standard",
        duration: "1 Year",
        batchSize: "15-18",
        features: {
          "Early conceptual clarity": false,
          "Weekly mock tests": true,
          "Daily classes": true,
          "Current affairs coverage": true,
          "Interview preparation": true,
          "Personal mentor": true,
          "Study material": true,
          "Doubt sessions": true,
        },
        bestFor: "Class 12 students with some preparation",
      },
      {
        name: "3-Month Crash",
        duration: "3 Months",
        batchSize: "20-25",
        features: {
          "Early conceptual clarity": false,
          "Weekly mock tests": true,
          "Daily classes": false,
          "Current affairs coverage": true,
          "Interview preparation": false,
          "Personal mentor": false,
          "Study material": true,
          "Doubt sessions": true,
        },
        bestFor: "Last-minute intensive revision",
      },
    ],
    ipmat: [
      {
        name: "Long-Term (Class 11-12)",
        duration: "2 Years",
        batchSize: "12-15",
        features: {
          "Quantitative aptitude mastery": true,
          "Verbal ability training": true,
          "200+ mock tests": true,
          "Interview preparation": true,
          "Logical reasoning": true,
          "Personal mentor": true,
          "Study material": true,
          "Time management workshops": true,
        },
        bestFor: "Serious IIM aspirants",
        popular: true,
      },
      {
        name: "12th Standard",
        duration: "1 Year",
        batchSize: "15-18",
        features: {
          "Quantitative aptitude mastery": true,
          "Verbal ability training": true,
          "200+ mock tests": false,
          "Interview preparation": true,
          "Logical reasoning": true,
          "Personal mentor": true,
          "Study material": true,
          "Time management workshops": true,
        },
        bestFor: "Class 12 IPMAT aspirants",
      },
    ],
  }

  const currentBatches = batchComparison[selectedProgram as keyof typeof batchComparison]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pb-24">
        <section className="relative overflow-hidden bg-slate-900 pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Background image with overlay element */}
          <div className="absolute inset-0 z-0">
            <img
              src="/Classroom.png"
              alt="ResultPrep Classroom"
              className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-3/5 text-center flex flex-col items-center justify-center">
              <div className="inline-block bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase mb-6 backdrop-blur-sm">
                Program Comparison
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-[70px] font-serif text-white mb-6 leading-[1.1]">
                Compare Our <br /><span className="text-orange-400 italic">Batches</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                Find the perfect program that matches your timeline, goals, and preparation level
              </p>
            </div>

            <div className="w-full md:w-2/5 hidden md:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                <img
                  src="/Classroom.png"
                  alt="ResultPrep Classroom Study Session"
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="pt-20 pb-0">
          <div className="container mx-auto px-6">
            <div className="w-full overflow-x-auto scrollbar-hide pt-6 pb-6 -mt-6">
              <div className="min-w-[800px] xl:min-w-0 w-full">
                <div
                  className="grid gap-4 xl:gap-6"
                  style={{ gridTemplateColumns: `minmax(150px, 200px) repeat(${currentBatches.length}, minmax(0, 1fr))` }}
                >
                  {/* Header Row / Toggles */}
                  <div className="p-4 flex flex-col justify-center items-center gap-4 border-r border-slate-100 pr-4">
                    <Button
                      onClick={() => setSelectedProgram("clat")}
                      className={`rounded-full px-6 h-12 w-full font-bold transition-all ${selectedProgram === "clat"
                        ? "bg-orange-600 hover:bg-orange-700 text-white shadow-md relative z-10"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                        }`}
                    >
                      CLAT Programs
                    </Button>
                    <Button
                      onClick={() => setSelectedProgram("ipmat")}
                      className={`rounded-full px-6 h-12 w-full font-bold transition-all ${selectedProgram === "ipmat"
                        ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md relative z-10"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                        }`}
                    >
                      IPMAT Programs
                    </Button>
                  </div>
                  {currentBatches.map((batch, i) => (
                    <Card
                      key={i}
                      className={`relative border shadow-xl rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden bg-white ${batch.popular ? "border-orange-200 ring-4 ring-orange-50 shadow-orange-100/50 z-10 lg:scale-105" : "border-slate-100"
                        }`}
                    >
                      {/* Decorative top accent line */}
                      <div className={`absolute top-0 left-0 w-full h-1.5 ${batch.popular ? "bg-gradient-to-r from-orange-400 to-orange-600" : "bg-gradient-to-r from-slate-200 to-slate-300"}`} />

                      <CardContent className="p-6 pt-7 flex flex-col justify-between h-full relative z-10">
                        <div className="w-full flex-grow flex flex-col items-center justify-start text-center">
                          <div className="h-8 mb-2 flex items-center justify-center">
                            {batch.popular && (
                              <div className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider inline-flex items-center justify-center border border-orange-100">
                                <span className="mr-1">★</span> Most Popular
                              </div>
                            )}
                          </div>

                          <h3 className={`text-xl md:text-2xl font-serif mb-5 leading-tight ${batch.popular ? "text-slate-900" : "text-slate-800"}`}>
                            {batch.name}
                          </h3>

                          <div className="w-full space-y-3 mb-8">
                            <div className="flex flex-col items-center justify-center px-4 py-3 bg-slate-50/80 rounded-xl border border-slate-100/80 transition-colors hover:bg-white">
                              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                                <Calendar className="w-4 h-4 text-slate-400" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Duration</span>
                              </div>
                              <span className="text-sm font-bold text-slate-800">{batch.duration}</span>
                            </div>

                            <div className="flex flex-col items-center justify-center px-4 py-3 bg-slate-50/80 rounded-xl border border-slate-100/80 transition-colors hover:bg-white text-center">
                              <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                                <Users className="w-4 h-4 text-slate-400" />
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">Batch Size</span>
                              </div>
                              <span className="text-sm font-bold text-slate-800">{batch.batchSize} students</span>
                            </div>
                          </div>
                        </div>

                        <Link href="/book-trial" className="w-full mt-auto block">
                          <Button
                            className={`w-full h-12 rounded-xl font-bold text-sm shadow-sm transition-all ${batch.popular
                              ? "bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white hover:shadow-md hover:scale-[1.02]"
                              : "bg-slate-900 hover:bg-slate-800 text-white hover:scale-[1.02]"
                              }`}
                          >
                            Book Trial
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Feature Rows */}
                  {Object.keys(currentBatches[0].features).map((feature, idx) => (
                    <Fragment key={`feature-row-${idx}`}>
                      <div className="p-4 flex items-center">
                        <span className="font-semibold text-slate-700">{feature}</span>
                      </div>
                      {currentBatches.map((batch, batchIdx) => (
                        <div key={`feature-${idx}-${batchIdx}`} className="p-4 flex items-center justify-center group">
                          {batch.features[feature as keyof typeof batch.features] ? (
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center transition-all duration-300 group-hover:scale-150 group-hover:shadow-lg">
                              <Check className="w-5 h-5 text-green-600" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-all duration-300 group-hover:scale-150 group-hover:shadow-lg">
                              <X className="w-5 h-5 text-slate-400" />
                            </div>
                          )}
                        </div>
                      ))}
                    </Fragment>
                  ))}

                  {/* Best For Row */}
                  <div className="p-4 flex items-center">
                    <span className="font-semibold text-slate-700">Best For</span>
                  </div>
                  {currentBatches.map((batch, i) => (
                    <div key={`bestfor-${i}`} className="p-4">
                      <div className="rounded-2xl p-4 text-center bg-violet-100">
                        <p className="text-sm font-medium text-violet-800">{batch.bestFor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pt-4 pb-24">
          <div className="container mx-auto px-6">
            <div className="bg-slate-900 rounded-3xl p-10 md:p-14 text-center border border-slate-800 shadow-xl mx-auto max-w-4xl relative overflow-hidden group">
              {/* Decorative minimal background blobs */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-white/10 border border-white/20 p-3 rounded-full shadow-sm mb-6 inline-flex backdrop-blur-sm">
                  <Calendar className="w-6 h-6 text-orange-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Still confused which batch to choose?</h2>
                <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                  Our counselors can help you select the right program based on your current preparation level and goals.
                </p>
                <Link href="/contact">
                  <Button className="bg-orange-600 hover:bg-black text-white rounded-full h-14 px-10 text-base font-bold shadow-lg shadow-orange-600/20 transition-all hover:shadow-black/50 hover:-translate-y-1 border border-transparent hover:border-slate-800">
                    Talk to a Counselor
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
