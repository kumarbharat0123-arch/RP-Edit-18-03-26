"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Target, Sparkles } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function GenericTrialBooking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "clat",
    preferredDate: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // ... existing code (handleSubmit and handleChange logic) ...

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar />
      <main className="flex-grow pt-24 pb-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column */}
              <div className="space-y-8">
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-indigo-600 text-white rounded-full text-sm font-bold animate-pulse shadow-lg">
                  <Sparkles className="h-4 w-4" />
                  <span>Registration Form — Free for a Limited Time</span>
                </div>

                <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Start Your Journey to <br />
                  <span className="text-orange-600">Top NLUs & IIMs</span>
                </h1>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-white p-3 rounded-2xl shadow-sm">
                      <Clock className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">90-Minute Interactive Class</h4>
                      <p className="text-slate-500 text-sm">Deep dive into exam strategies and live problem-solving.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-white p-3 rounded-2xl shadow-sm">
                      <Target className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Personalized Mentorship</h4>
                      <p className="text-slate-500 text-sm">One-on-one session with NLU/IIM alumni after the class.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
              <div>
                <Card className="border-0 shadow-2xl shadow-orange-100 rounded-3xl overflow-hidden">
                  <div className="bg-gradient-to-r from-orange-600 to-indigo-600 p-6 text-white">
                    <h3 className="text-2xl font-bold">Register</h3>
                  </div>
                  <CardContent className="p-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-sm">Full Name</Label>
                        <Input className="bg-slate-50 border-slate-200 text-sm" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">Contact Number</Label>
                        <Input className="bg-slate-50 border-slate-200 text-sm" placeholder="+91..." />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm">Preferred Program</Label>
                      <Select>
                        <SelectTrigger className="bg-slate-50 border-slate-200 text-sm">
                          <SelectValue placeholder="Select Course" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="clat">CLAT Coaching</SelectItem>
                          <SelectItem value="ipmat">IPMAT (IIM Entrance)</SelectItem>
                          <SelectItem value="cuet">CUET (UG)</SelectItem>
                          <SelectItem value="integrated">Integrated Programs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full h-12 rounded-2xl bg-orange-600 hover:bg-orange-700 text-base font-bold shadow-xl shadow-orange-200 transition-all active:scale-95">
                      Confirm Trial Registration
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
