"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  Target,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function GenericTrialBooking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "clat",
    preferredDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, course: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          access_key: "32a03906-05a8-412c-97c1-989c4037a979",
        }),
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

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans selection:bg-orange-100">
      <Navbar />
      <main className="flex-grow pt-40 pb-24 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-50 rounded-full blur-[120px] -z-10 opacity-60" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[120px] -z-10 opacity-60" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Content Column */}
              <div className="space-y-12 order-2 lg:order-1 pt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-sm font-bold animate-fade-in">
                  <span className="flex h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                  Limited Slots Available • Bengaluru Campus
                </div>

                <div className="space-y-6">
                  <h1 className="text-5xl lg:text-7xl font-serif text-slate-900 leading-[1.1] tracking-tight">
                    Secure Your <br />
                    <span className="text-orange-600 underline decoration-orange-200 underline-offset-8">
                      Free Trial
                    </span>{" "}
                    Class
                  </h1>
                  <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                    Experience the ResultPrep advantage. Join a real class, meet
                    our mentors, and start your journey towards excellence.
                  </p>
                </div>

                {/* Features List */}
                <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    {
                      icon: <Clock className="w-6 h-6 text-orange-600" />,
                      title: "90 Min Session",
                      desc: "Full interactive classroom exp",
                    },
                    {
                      icon: <Target className="w-6 h-6 text-indigo-600" />,
                      title: "Live Analysis",
                      desc: "Real-time concept breakdown",
                    },
                    {
                      icon: <Sparkles className="w-6 h-6 text-orange-600" />,
                      title: "Expert Guidance",
                      desc: "Mentorship by NLU alumni",
                    },
                    {
                      icon: (
                        <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                      ),
                      title: "Zero Risk",
                      desc: "Completely free of charge",
                    },
                  ].map((feature, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {feature.title}
                        </h4>
                        <p className="text-sm text-slate-500">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Trust Indicator without photo */}
                <div className="pt-8 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm"
                        >
                          <img
                            src={`https://i.pravatar.cc/100?img=${i + 30}`}
                            alt="Success Student"
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-slate-900 font-bold text-lg leading-tight">
                        1200+ Students
                      </div>
                      <div className="text-slate-500 text-sm">
                        Successfully registered for trials this month
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Column */}
              <div className="order-1 lg:order-2">
                <Card className="border-none shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[3rem] overflow-hidden bg-white/70 backdrop-blur-xl border border-white/50 relative">
                  <div className="bg-slate-900 p-8 pt-10 text-center relative overflow-hidden rounded-t-[3rem]">
                    <div className="relative z-10">
                      <h3 className="text-3xl font-serif text-white mb-2">
                        Registration Form
                      </h3>
                      <p className="text-slate-400 text-sm">
                        Takes less than 30 seconds
                      </p>
                    </div>
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-600/20 rounded-full blur-[60px]" />
                  </div>

                  <CardContent className="p-8 lg:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="name"
                            className="text-slate-700 font-semibold ml-1"
                          >
                            Full Name
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="h-14 border-slate-200 rounded-2xl focus:ring-orange-500 focus:border-orange-500 bg-slate-50/50"
                            placeholder="Ex: Amaan"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="phone"
                            className="text-slate-700 font-semibold ml-1"
                          >
                            Mobile Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="h-14 border-slate-200 rounded-2xl focus:ring-orange-500 focus:border-orange-500 bg-slate-50/50"
                            placeholder="+91 00000 00000"
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label
                            htmlFor="course"
                            className="text-slate-700 font-semibold ml-1"
                          >
                            Interested Course
                          </Label>
                          <Select
                            onValueChange={handleSelectChange}
                            defaultValue={formData.course}
                          >
                            <SelectTrigger className="h-14 border-slate-200 rounded-2xl bg-slate-50/50">
                              <SelectValue placeholder="Select Course" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-slate-100 shadow-2xl">
                              <SelectItem value="clat">
                                CLAT Coaching
                              </SelectItem>
                              <SelectItem value="ipmat">
                                IPMAT (IIM Entrance)
                              </SelectItem>
                              <SelectItem value="cuet">CUET Prep</SelectItem>
                              <SelectItem value="integrated">
                                Integrated (5-Year)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-16 rounded-[2rem] bg-orange-600 hover:bg-slate-900 text-white text-lg font-bold shadow-xl shadow-orange-200 transition-all flex items-center justify-center gap-2 group/btn"
                      >
                        {isSubmitting ? (
                          "Processing..."
                        ) : (
                          <>
                            Confirm Trial Registration
                            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>

                      <div className="flex items-center justify-center gap-2 pt-2">
                        <Sparkles className="w-4 h-4 text-orange-500" />
                        <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">
                          100% Free Trial • No Credit Card Required
                        </p>
                      </div>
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
