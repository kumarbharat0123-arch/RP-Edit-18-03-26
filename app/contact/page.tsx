"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "32a03906-05a8-412c-97c1-989c4037a979");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        (event.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">
                Get in Touch
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Have questions about our programs? Our admissions team is here
                to help you find the perfect path.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <Card className="border-none shadow-lg rounded-3xl bg-gradient-to-br from-orange-50 to-indigo-50">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-serif text-slate-900 mb-6">
                      Contact Information
                    </h3>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 mb-1">
                            Phone
                          </p>
                          <a
                            href="tel:+918970007497"
                            className="text-slate-600 hover:text-orange-600 transition-colors"
                          >
                            +91-8970007497
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 mb-1">
                            Email
                          </p>
                          <a
                            href="mailto:resultpreptutorial@gmail.com"
                            className="text-slate-600 hover:text-indigo-600 transition-colors"
                          >
                            resultpreptutorial@gmail.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 mb-1">
                            Address
                          </p>
                          <p className="text-slate-600 leading-relaxed">
                            GSS Complex, 2nd Floor, 601, 16th Cross Rd,
                            <br />
                            HMT Layout, Vidyaranyapura,
                            <br />
                            Bengaluru, Karnataka 560097
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 mb-1">
                            Office Hours
                          </p>
                          <p className="text-slate-600">
                            Monday - Saturday: 9:00 AM - 7:00 PM
                          </p>
                          <p className="text-slate-600">
                            Sunday: 10:00 AM - 5:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg rounded-3xl">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-serif text-slate-900 mb-4">
                      Quick Links
                    </h3>
                    <div className="space-y-3">
                      <a
                        href="/book-trial"
                        className="block text-orange-600 hover:text-orange-700 font-medium transition-colors"
                      >
                        Book a Free Trial Class →
                      </a>
                      <a
                        href="/pricing"
                        className="block text-orange-600 hover:text-orange-700 font-medium transition-colors"
                      >
                        View Fee Structure →
                      </a>
                      <a
                        href="/about"
                        className="block text-orange-600 hover:text-orange-700 font-medium transition-colors"
                      >
                        Learn About Us →
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-none shadow-xl rounded-3xl">
                <CardContent className="p-10">
                  <h3 className="text-2xl font-serif text-slate-900 mb-6">
                    Send us a Message
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Full Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter your name"
                        className="rounded-xl border-slate-200 h-12"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="rounded-xl border-slate-200 h-12"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="rounded-xl border-slate-200 h-12"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="program"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Program Interest
                      </label>
                      <select
                        id="program"
                        name="program"
                        className="w-full h-12 rounded-xl border border-slate-200 px-4 text-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">Select a program</option>
                        <option value="CLAT Preparation">
                          CLAT Preparation
                        </option>
                        <option value="AILET (NLU Delhi)">
                          AILET (NLU Delhi)
                        </option>
                        <option value="IPMAT Indore/Rohtak">
                          IPMAT Indore/Rohtak
                        </option>
                        <option value="CUET + Christ Integrated">
                          CUET + Christ Integrated
                        </option>
                        <option value="IIM Bangalore Program">
                          IIM Bangalore Program
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-slate-700 mb-2"
                      >
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your goals and how we can help..."
                        className="rounded-xl border-slate-200 min-h-32"
                        required
                      />
                    </div>

                    {submitStatus === "success" && (
                      <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-start gap-3 border border-green-200">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold">
                            Message sent successfully!
                          </p>
                          <p className="text-sm">
                            We'll get back to you to{" "}
                            {`resultpreptutorial@gmail.com`} shortly.
                          </p>
                        </div>
                      </div>
                    )}

                    {submitStatus === "error" && (
                      <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm border border-red-200">
                        <p className="font-semibold">Failed to send message.</p>
                        <p>
                          Please review your information or try again later.
                        </p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-14 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
