import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Calendar, BookOpen, Users, Video, FileText } from "lucide-react"

export default function SchedulePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <section className="bg-gradient-to-br from-orange-50 to-indigo-50 py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6">Class Schedule</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our structured timetable ensures comprehensive coverage of all topics with regular assessments
            </p>
          </div>
        </section>

        {/* Weekly Schedule for CLAT */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="mb-12">
                <h2 className="text-4xl font-serif text-slate-900 mb-2">CLAT Long-Term Batch (Sample Week)</h2>
                <p className="text-lg text-slate-600">Monday to Saturday • 3 hours daily</p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    day: "Monday",
                    slots: [
                      { time: "4:00 PM - 5:30 PM", subject: "Legal Reasoning", icon: BookOpen, color: "orange" },
                      { time: "5:30 PM - 7:00 PM", subject: "Logical Reasoning", icon: BookOpen, color: "indigo" },
                    ],
                  },
                  {
                    day: "Tuesday",
                    slots: [
                      { time: "4:00 PM - 5:30 PM", subject: "English Language", icon: BookOpen, color: "orange" },
                      { time: "5:30 PM - 7:00 PM", subject: "Current Affairs", icon: FileText, color: "indigo" },
                    ],
                  },
                  {
                    day: "Wednesday",
                    slots: [
                      {
                        time: "4:00 PM - 5:30 PM",
                        subject: "Quantitative Techniques",
                        icon: BookOpen,
                        color: "orange",
                      },
                      {
                        time: "5:30 PM - 7:00 PM",
                        subject: "Legal Reasoning Practice",
                        icon: BookOpen,
                        color: "indigo",
                      },
                    ],
                  },
                  {
                    day: "Thursday",
                    slots: [
                      { time: "4:00 PM - 5:30 PM", subject: "Logical Reasoning", icon: BookOpen, color: "orange" },
                      { time: "5:30 PM - 7:00 PM", subject: "Mock Test Discussion", icon: Users, color: "indigo" },
                    ],
                  },
                  {
                    day: "Friday",
                    slots: [
                      { time: "4:00 PM - 5:30 PM", subject: "English Comprehension", icon: BookOpen, color: "orange" },
                      {
                        time: "5:30 PM - 7:00 PM",
                        subject: "Current Affairs Weekly Digest",
                        icon: FileText,
                        color: "indigo",
                      },
                    ],
                  },
                  {
                    day: "Saturday",
                    slots: [
                      {
                        time: "10:00 AM - 12:30 PM",
                        subject: "Full-Length Mock Test",
                        icon: FileText,
                        color: "orange",
                      },
                      { time: "2:00 PM - 4:00 PM", subject: "Doubt Clearing Session", icon: Users, color: "indigo" },
                    ],
                  },
                  {
                    day: "Sunday",
                    slots: [
                      { time: "Optional", subject: "Self-Study & Mock Analysis", icon: BookOpen, color: "slate" },
                    ],
                  },
                ].map((daySchedule, i) => (
                  <Card key={i} className="border-none shadow-lg rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="w-32 flex-shrink-0">
                          <div className="text-2xl font-bold text-slate-900">{daySchedule.day}</div>
                        </div>
                        <div className="flex-grow space-y-3">
                          {daySchedule.slots.map((slot, j) => (
                            <div
                              key={j}
                              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                            >
                              <div className="flex items-center gap-3 flex-shrink-0">
                                <Clock className="w-5 h-5 text-slate-400" />
                                <span className="font-semibold text-slate-700 text-sm">{slot.time}</span>
                              </div>
                              <div className="flex items-center gap-3 flex-grow">
                                <div
                                  className={`w-10 h-10 rounded-xl ${
                                    slot.color === "orange"
                                      ? "bg-orange-100"
                                      : slot.color === "indigo"
                                        ? "bg-indigo-100"
                                        : "bg-slate-200"
                                  } flex items-center justify-center flex-shrink-0`}
                                >
                                  <slot.icon
                                    className={`w-5 h-5 ${
                                      slot.color === "orange"
                                        ? "text-orange-600"
                                        : slot.color === "indigo"
                                          ? "text-indigo-600"
                                          : "text-slate-500"
                                    }`}
                                  />
                                </div>
                                <span className="font-medium text-slate-900">{slot.subject}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* IPMAT Schedule */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="mb-12">
                <h2 className="text-4xl font-serif text-slate-900 mb-2">IPMAT Batch (Sample Week)</h2>
                <p className="text-lg text-slate-600">Monday to Saturday • Flexible evening slots</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { day: "Mon & Wed", focus: "Quantitative Aptitude", topics: "Algebra, Geometry, Number System" },
                  { day: "Tue & Thu", focus: "Verbal Ability", topics: "Reading Comprehension, Grammar" },
                  { day: "Friday", focus: "Logical Reasoning", topics: "Puzzles, Data Interpretation" },
                  { day: "Saturday", focus: "Mock Tests & Discussion", topics: "Full-length tests + analysis" },
                ].map((schedule, i) => (
                  <Card key={i} className="border-none shadow-lg rounded-3xl">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <Calendar className="w-6 h-6 text-indigo-600" />
                        <h3 className="text-xl font-bold text-slate-900">{schedule.day}</h3>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <span className="text-sm text-slate-500 uppercase tracking-wide">Focus Area</span>
                          <p className="text-lg font-semibold text-indigo-600">{schedule.focus}</p>
                        </div>
                        <div>
                          <span className="text-sm text-slate-500 uppercase tracking-wide">Topics Covered</span>
                          <p className="text-slate-700">{schedule.topics}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Additional Features */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-serif text-slate-900 mb-12 text-center">Beyond Regular Classes</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Video,
                    title: "Recorded Lectures",
                    desc: "Access all classes on our learning platform for revision",
                  },
                  {
                    icon: Users,
                    title: "Weekly Mentoring",
                    desc: "One-on-one sessions with personal mentors every week",
                  },
                  {
                    icon: FileText,
                    title: "Daily Assignments",
                    desc: "Practice questions and homework to reinforce concepts",
                  },
                ].map((feature, i) => (
                  <Card key={i} className="border-none shadow-lg rounded-2xl text-center">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 rounded-2xl bg-orange-100 mx-auto mb-6 flex items-center justify-center">
                        <feature.icon className="w-8 h-8 text-orange-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                      <p className="text-slate-600">{feature.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Note */}
        <section className="py-12 bg-orange-50">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-slate-700">
                <strong>Note:</strong> This is a sample schedule. Actual timings may vary based on batch and student
                preferences. Contact us for the latest timetable for your chosen program.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
