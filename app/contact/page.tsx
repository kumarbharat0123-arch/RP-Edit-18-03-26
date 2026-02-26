"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

import { ExternalLink, ChevronRight } from "lucide-react";

export default function ContactPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    formData.append("access_key", "32a03906-05a8-412c-97c1-989c4037a979");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        router.push("/thank-you");
      } else {
        console.error("Submission error:", data);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Failed to send message. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const mapUrl =
    "https://www.google.com/maps?sca_esv=76fe5ae76524aec0&sxsrf=ANbL-n5WWIDFjIsOrVVYusvHeybUZ35-3A:1771935204107&iflsig=AFdpzrgAAAAAaZ2j9DCErWpNsRuvtArFYHHbnpBB8l78&gs_lp=Egdnd3Mtd2l6GgIYAiIKcmVzdWx0cHJlcCoCCAAyBBAjGCcyChAjGIAEGCcYigUyBBAjGCcyCBAAGIAEGKIEMgUQABjvBTIFEAAY7wVIzBdQsgJY1Q1wAXgAkAEAmAHPAaABgQ6qAQUwLjguMrgBA8gBAPgBAZgCC6ACtw6oAgrCAgcQIxgnGOoCwgINECMY8AUYJxjJAhjqAsICChAjGCcY6gIYiwPCAgsQABiABBiRAhiKBcICERAuGIAEGJECGNEDGMcBGIoFwgIOEC4YgAQYsQMY0QMYxwHCAgsQLhiABBixAxiDAcICBRAuGIAEwgILEAAYgAQYsQMYgwHCAggQABiABBixA8ICCBAuGIAEGLEDwgIOEAAYgAQYkQIYsQMYigXCAgsQABiABBixAxjJA8ICCxAAGIAEGJIDGIoFwgIREC4YgAQYkQIYxwEYigUYrwHCAgUQABiABMICBxAAGIAEGArCAgkQABiABBgKGAvCAgkQLhiABBgKGAuYAwnxBaRn2MU-5TiQkgcFMS43LjOgB41osgcFMC43LjO4B64OwgcFMC41LjbIByWACAA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KZFDcD72I647MfVO-F5Sqctr&daddr=2nd+Floor,+GSS+Complex,+601,+16th+Cross+Rd,+HMT+Layout+4th+Block,+Vidyaranyapura,+Bengaluru,+Karnataka+560097";

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6">
          {/* Creative Split Hero */}
          <section className="max-w-6xl mx-auto mb-20">
            <div className="grid lg:grid-cols-12 gap-12 items-center bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/50 rounded-full blur-[100px] -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-100/50 rounded-full blur-[100px] -ml-32 -mb-32" />

              <div className="lg:col-span-7 space-y-6 relative z-10">
                <span className="text-orange-600 font-bold uppercase tracking-[0.2em] text-xs px-4 py-1.5 rounded-full bg-orange-50 inline-block">
                  Admissions Open 2026-27
                </span>
                <h1 className="text-5xl md:text-6xl font-serif text-slate-900 leading-[1.1]">
                  Connect with our <br />
                  <span className="text-orange-600 italic">
                    Academic Mentors
                  </span>
                </h1>
                <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                  Have questions about our programs? Our admissions team is here
                  to help you navigate your path to the NLUs and top law
                  schools.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-4 py-2 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium">
                      Currently Active
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-4 py-2 rounded-xl">
                    <Clock className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium">
                      Avg Response: 2 hrs
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-700 max-w-[320px] mx-auto">
                  <img
                    src="/Contact Us.png"
                    alt="Contact ResultPrep"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
                {/* Decorative floating elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-orange-200 rounded-full blur-2xl opacity-60 mix-blend-multiply animate-pulse" />
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-indigo-200 rounded-full blur-2xl opacity-60 mix-blend-multiply" />
              </div>
            </div>
          </section>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12">
              {/* Information Cards (LG: 5 col) */}
              <div className="lg:col-span-5 space-y-8">
                {/* Method Grid */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="group bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-start gap-6 hover:-translate-y-1 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500">
                      <Phone className="w-7 h-7 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">
                        Call Us
                      </p>
                      <a
                        href="tel:+918970007497"
                        className="text-xl font-bold text-slate-900 hover:text-orange-600 transition-colors tracking-tight"
                      >
                        +91 89700 07497
                      </a>
                    </div>
                  </div>

                  <div className="group bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-start gap-6 hover:-translate-y-1 transition-all duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500">
                      <Mail className="w-7 h-7 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">
                        Email Us
                      </p>
                      <a
                        href="mailto:resultpreptutorial@gmail.com"
                        className="text-xl font-bold text-slate-900 hover:text-indigo-600 transition-colors tracking-tight"
                      >
                        resultpreptutorial@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="group bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-6 hover:-translate-y-1 transition-all duration-500">
                    <div className="flex items-start gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500">
                        <MapPin className="w-7 h-7 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-1">
                          Our Campus
                        </p>
                        <p className="font-bold text-slate-900 leading-snug">
                          GSS Complex, 2nd Floor, 601, 16th Cross Rd, HMT
                          Layout, Vidyaranyapura, Bengaluru.
                        </p>
                      </div>
                    </div>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center gap-2 font-bold hover:bg-orange-600 transition-colors group/btn"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on Google Maps
                    </a>
                  </div>
                </div>

                {/* Office Clock */}
                <Card className="border-none shadow-xl rounded-[2rem] bg-indigo-950 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -mr-16 -mt-16" />
                  <CardContent className="p-8 relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <Clock className="w-5 h-5 text-indigo-400" />
                      <h3 className="text-lg font-bold">Office Hours</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-white/10 text-sm">
                        <span className="text-indigo-300">Mon - Sat</span>
                        <span className="font-bold">9:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-indigo-300">Sunday</span>
                        <span className="font-bold">10:00 AM - 5:00 PM</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Form Section (LG: 7 col) */}
              <div className="lg:col-span-7">
                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white relative">
                  <CardContent className="p-10 md:p-14">
                    <div className="mb-10 text-center lg:text-left">
                      <h2 className="text-3xl font-serif text-slate-900 mb-3 text-slate-900">
                        Send us a Message
                      </h2>
                      <p className="text-slate-500">
                        Fill out the form below and one of our academic
                        counselors will reach out to you shortly.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                            Full Name
                          </label>
                          <Input
                            name="name"
                            placeholder="Ex: Aaditya Sharma"
                            className="rounded-2xl border-slate-100 bg-slate-50/50 h-14 px-6 focus:ring-2 focus:ring-orange-500/20 transition-all text-slate-900"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                            Email Address
                          </label>
                          <Input
                            name="email"
                            type="email"
                            placeholder="aaditya@email.com"
                            className="rounded-2xl border-slate-100 bg-slate-50/50 h-14 px-6 focus:ring-2 focus:ring-orange-500/20 transition-all text-slate-900"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                            Phone Number
                          </label>
                          <Input
                            name="phone"
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            className="rounded-2xl border-slate-100 bg-slate-50/50 h-14 px-6 focus:ring-2 focus:ring-orange-500/20 transition-all text-slate-900"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                            Program Interest
                          </label>
                          <div className="relative">
                            <select
                              name="program"
                              className="w-full h-14 rounded-2xl border border-slate-100 bg-slate-50/50 px-6 text-slate-900 appearance-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                              required
                            >
                              <option value="">Select a program</option>
                              <option>CLAT Comprehensive</option>
                              <option>AILET (NLU Delhi)</option>
                              <option>IPMAT Indore/Rohtak</option>
                              <option>CUET Plus</option>
                              <option>Other</option>
                            </select>
                            <ChevronRight className="w-4 h-4 absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-slate-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">
                          Your Message
                        </label>
                        <Textarea
                          name="message"
                          placeholder="Tell us about your law school goals..."
                          className="rounded-2xl border-slate-100 bg-slate-50/50 min-h-32 px-6 py-4 focus:ring-2 focus:ring-orange-500/20 transition-all text-slate-900"
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-16 rounded-2xl bg-orange-600 hover:bg-slate-900 text-white font-bold text-lg shadow-xl shadow-orange-200 transition-all flex items-center justify-center gap-3 group"
                      >
                        {isSubmitting ? (
                          "Sending inquiry..."
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
