import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function FacultyPage() {
  const faculty = [
    {
      name: "Mr. Rajat Tanwar",
      dept: "Legal Reasoning & English",
      qualification: "Legal Associate, ISRO",
      bio: "15+ years of offline classroom teaching experience. Focuses on conceptual clarity in legal reasoning and precision in English through active classroom discussion. Known for breaking down complex legal passages and arguments into simple, test-ready logic.",
      philosophy: "Law is best understood through reasoning, discussion, and practice, not passive watching.",
      photo: "/faculty-1.jpg",
    },
    {
      name: "Mr. Quassain Raza Akram",
      dept: "English",
      qualification: "NUSRL Ranchi Alumni",
      bio: "Strong foundation in English language and legal reasoning with extensive experience in classroom-based teaching. Emphasizes critical reading, logical structuring of arguments, and accuracy in language for competitive law exams.",
      philosophy: "Clear thinking begins with clear language and disciplined reasoning.",
      photo: "/faculty-2.jpg",
    },
    {
      name: "Mr. Bharat Singh",
      dept: "Logical Reasoning",
      qualification: "Government Counsel, Supreme Court of India",
      bio: "Practicing advocate with hands-on experience in constitutional and statutory interpretation. Brings real courtroom logic into the classroom, helping students approach logical reasoning with precision, structure, and practical insight.",
      philosophy: "Logic is not guesswork. It is disciplined thinking backed by clarity and consistency.",
      photo: "/faculty-3.jpg",
    },
    {
      name: "Mr. Ahsan Ahmad",
      dept: "G.K. & Current Affairs",
      qualification: "Subject Matter Expert – General Studies",
      bio: "Specializes in building strong conceptual understanding of static G.K. and current affairs with clear context and relevance. Focuses on connecting news, history, and governance to help students retain and apply information effectively in exams.",
      philosophy: "Awareness is not about memorizing facts, but understanding their impact.",
      photo: "/faculty-4.jpg",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-br from-slate-900 to-indigo-900 text-white py-24">
          <div className="container mx-auto px-6 text-center">
            <span className="inline-block px-4 py-2 bg-orange-600 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
              Our Mentors
            </span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
              Meet the Minds Behind <br />
              <span className="text-orange-400">Offline Excellence</span>
            </h1>
            <p className="text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              NLU & IIM alumni who believe in the power of face-to-face mentorship over screen-based instruction
            </p>
          </div>
        </section>

        <section className="py-24 container mx-auto px-6 bg-white">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-serif text-slate-900 mb-6">Why Our Faculty Chooses Offline Teaching</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Every member of our team transitioned from online teaching to offline coaching because they witnessed
              firsthand how in-person interaction transforms learning outcomes. They're not just instructors - they're
              mentors who know each student by name.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {faculty.map((member, idx) => (
              <Card
                key={idx}
                className="overflow-hidden group border-2 border-slate-100 hover:border-orange-200 transition-all rounded-3xl shadow-lg hover:shadow-2xl"
              >
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="md:col-span-2">
                    <div className="aspect-[3/4] bg-slate-100">
                      <img
                        src={member.photo || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <CardContent className="md:col-span-3 p-8">
                    <h3 className="text-2xl font-bold mb-2 text-slate-900">{member.name}</h3>
                    <div className="text-orange-600 font-bold text-sm mb-1 uppercase tracking-wider">{member.dept}</div>
                    <div className="text-indigo-600 font-semibold text-sm mb-6">{member.qualification}</div>
                    <p className="text-slate-600 text-base mb-6 leading-relaxed">{member.bio}</p>
                    <div className="bg-orange-50 p-4 rounded-xl border-l-4 border-orange-600">
                      <p className="text-sm font-semibold text-slate-700 italic">"{member.philosophy}"</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-indigo-50 to-orange-50">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto bg-white p-12 md:p-16 rounded-[3rem] shadow-2xl border-2 border-slate-100">
              <h2 className="text-4xl font-serif mb-8 text-center text-slate-900">
                Faculty Masterclass - Live Teaching Session
              </h2>
              <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden relative">
                <iframe
                  src="https://www.youtube.com/embed/zCdiR764gKQ"
                  title="Faculty teaching in offline classroom"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-center text-slate-600 mt-8 text-lg">
                Watch how our faculty conducts interactive offline sessions that online platforms can't replicate
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
