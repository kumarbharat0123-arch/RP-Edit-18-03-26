"use client"

import { useState } from "react"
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
      <main className="flex-grow pt-32 pb-24">
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Compare Our Batches</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Find the perfect program that matches your timeline, goals, and preparation level
            </p>
          </div>
        </section>

        <section className="py-16 border-b border-slate-100">
          <div className="container mx-auto px-6">
            <div className="flex justify-center gap-4">
              <Button
                onClick={() => setSelectedProgram("clat")}
                className={`rounded-full px-8 h-12 font-bold transition-all ${
                  selectedProgram === "clat"
                    ? "bg-orange-600 hover:bg-orange-700 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                CLAT Programs
              </Button>
              <Button
                onClick={() => setSelectedProgram("ipmat")}
                className={`rounded-full px-8 h-12 font-bold transition-all ${
                  selectedProgram === "ipmat"
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                IPMAT Programs
              </Button>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="overflow-x-auto">
              <div className="min-w-[900px]">
                <div
                  className="grid gap-6"
                  style={{ gridTemplateColumns: `200px repeat(${currentBatches.length}, 1fr)` }}
                >
                  {/* Header Row */}
                  <div className="p-4"></div>
                  {currentBatches.map((batch, i) => (
                    <Card
                      key={i}
                      className={`border-none shadow-xl rounded-3xl transition-all duration-300 hover:scale-110 hover:z-10 hover:shadow-2xl ${
                        batch.popular ? "ring-2 ring-orange-600 scale-105" : ""
                      }`}
                    >
                      <CardContent className="p-8 text-center">
                        {batch.popular && (
                          <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                            Most Popular
                          </div>
                        )}
                        <h3 className="text-2xl font-serif text-slate-900 mb-2">{batch.name}</h3>
                        <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mb-4">
                          <Calendar className="w-4 h-4" />
                          {batch.duration}
                        </div>
                        <div className="flex items-center justify-center gap-2 text-slate-600 text-sm mb-6">
                          <Users className="w-4 h-4" />
                          Batch: {batch.batchSize} students
                        </div>
                        <Link href="/book-trial">
                          <Button
                            className={`w-full rounded-full font-bold ${
                              batch.popular
                                ? "bg-orange-600 hover:bg-orange-700 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-900"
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
                    <>
                      <div key={`label-${idx}`} className="p-4 flex items-center">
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
                    </>
                  ))}

                  {/* Best For Row */}
                  <div className="p-4 flex items-center">
                    <span className="font-semibold text-slate-700">Best For</span>
                  </div>
                  {currentBatches.map((batch, i) => (
                    <div key={`bestfor-${i}`} className="p-4">
                      <div className="bg-orange-50 rounded-2xl p-4 text-center">
                        <p className="text-sm text-slate-700 font-medium">{batch.bestFor}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-serif text-slate-900 mb-6">Still confused which batch to choose?</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Our counselors can help you select the right program based on your current preparation level and goals.
            </p>
            <Link href="/contact">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full h-14 px-10 text-lg">
                Talk to a Counselor
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
