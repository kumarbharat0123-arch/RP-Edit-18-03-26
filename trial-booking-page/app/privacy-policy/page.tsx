import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Shield, Lock, Eye, FileText, Mail, Phone, MapPin, Search, Database, UserCheck, RefreshCw, CheckCircle, ExternalLink, Scale } from "lucide-react"

export default function PrivacyPolicy() {
    const sections = [
        {
            icon: Eye,
            title: "1. Information We Collect",
            content: (
                <div className="space-y-6">
                    <p>We may collect the following types of information:</p>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <UserCheck className="w-4 h-4 text-indigo-600" />
                            a. Personal Information
                        </h3>
                        <ul className="grid md:grid-cols-2 gap-2 text-slate-600">
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Name
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Email address
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Phone number
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> City / Location
                            </li>
                            <li className="flex items-center gap-2 col-span-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Educational details (if submitted through forms)
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <Database className="w-4 h-4 text-indigo-600" />
                            b. Non-Personal Information
                        </h3>
                        <ul className="grid md:grid-cols-2 gap-2 text-slate-600">
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Browser type
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Device information
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> IP address
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Pages visited and time spent on the website
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-indigo-600" />
                            c. Information from Forms
                        </h3>
                        <p className="text-slate-600 mb-2 font-medium">When you:</p>
                        <ul className="space-y-2 text-slate-600">
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Fill enquiry forms
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Register for courses
                            </li>
                            <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Submit reviews or testimonials
                            </li>
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            icon: Search,
            title: "2. How We Use Your Information",
            content: (
                <div className="space-y-4 text-slate-600">
                    <p>We use the collected information for:</p>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            "Responding to enquiries and providing support",
                            "Enrolling students in courses",
                            "Improving our website and services",
                            "Sending updates, notifications, or promotional content",
                            "Managing testimonials and feedback",
                            "Internal record keeping",
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                                <CheckCircle className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                                <p className="text-sm">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ),
        },
        {
            icon: Shield,
            title: "3. Sharing of Information",
            content: (
                <div className="space-y-4 text-slate-600">
                    <p className="font-bold text-slate-900">We do not sell, rent, or trade your personal information.</p>
                    <p>We may share your information only:</p>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</div>
                            <p>With trusted service providers (such as hosting, email services)</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</div>
                            <p>If required by law or legal process</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">3</div>
                            <p>To protect rights, property, or safety of ResultPrep or users</p>
                        </li>
                    </ul>
                </div>
            ),
        },
        {
            icon: Lock,
            title: "4. Cookies and Tracking Technologies",
            content: (
                <div className="space-y-4 text-slate-600">
                    <p>Our website may use cookies to:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Enhance user experience</li>
                        <li>Analyze website traffic</li>
                        <li>Remember user preferences</li>
                    </ul>
                    <p className="px-5 py-4 bg-slate-100 rounded-2xl text-sm italic font-medium border-l-4 border-slate-300">
                        You can disable cookies through your browser settings.
                    </p>
                </div>
            ),
        },
        {
            icon: Database,
            title: "5. Data Security",
            content: (
                <p className="text-slate-600 leading-relaxed">
                    We implement reasonable security measures to protect your information. However, no method of transmission over
                    the internet is completely secure.
                </p>
            ),
        },
        {
            icon: ExternalLink,
            title: "6. Third-Party Links",
            content: (
                <p className="text-slate-600 leading-relaxed">
                    Our website may contain links to third-party websites. We are not responsible for their privacy practices or
                    content.
                </p>
            ),
        },
        {
            icon: RefreshCw,
            title: "7. Testimonials and Reviews",
            content: (
                <div className="space-y-4 text-slate-600">
                    <p className="font-medium text-slate-900">If you submit a review or testimonial:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>It may be displayed publicly on our website</li>
                        <li>We may edit it for clarity, without changing its meaning</li>
                    </ul>
                </div>
            ),
        },
        {
            icon: Shield,
            title: "8. Children’s Privacy",
            content: (
                <p className="text-slate-600 leading-relaxed">
                    Our services are intended for students, often under parental guidance. We do not knowingly collect personal
                    data from children without consent from a parent or guardian.
                </p>
            ),
        },
        {
            icon: UserCheck,
            title: "9. Your Rights",
            content: (
                <div className="space-y-4 text-slate-600">
                    <p className="font-medium text-slate-900">You may:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Request access to your data</li>
                        <li>Ask for correction or deletion</li>
                        <li>Opt out of communications</li>
                    </ul>
                    <p>To do so, contact us using the details below.</p>
                </div>
            ),
        },
        {
            icon: Scale,
            title: "10. Changes to This Policy",
            content: (
                <p className="text-slate-600 leading-relaxed">
                    We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised
                    effective date.
                </p>
            ),
        },
    ]

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Navbar />
            <main className="flex-grow">
                {/* Simplified Hero */}
                <section className="bg-slate-900 text-white pt-48 pb-24 border-b border-white/5">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Privacy Policy</h1>
                        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
                            Last updated on 23 February, 2026
                        </p>
                    </div>
                </section>

                {/* content Section - Single Row Layout */}
                <section className="py-24 bg-slate-50/30">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 md:p-16 space-y-16">
                            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-serif text-center max-w-3xl mx-auto italic">
                                "This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you
                                visit our website or use our services."
                            </p>

                            <div className="space-y-20">
                                {sections.map((section, idx) => (
                                    <div key={idx} className="flex flex-col md:flex-row gap-8 items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                            <section.icon className="w-7 h-7" />
                                        </div>
                                        <div className="space-y-4 flex-grow">
                                            <h2 className="text-2xl md:text-3xl font-serif text-slate-900">{section.title}</h2>
                                            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                                                {section.content}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Final Section - 11. Contact Us */}
                            <div className="pt-20 border-t border-slate-100">
                                <div className="flex flex-col md:flex-row gap-8 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center flex-shrink-0 text-white shadow-lg">
                                        <Mail className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-8 flex-grow">
                                        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">11. Contact Us</h2>
                                        <div className="text-slate-600 space-y-6">
                                            <p>If you have any questions about this Privacy Policy, please contact:</p>
                                            <div className="grid md:grid-cols-2 gap-8">
                                                <div className="space-y-4">
                                                    <p className="text-xl font-bold text-slate-900">ResultPrep</p>
                                                    <div className="flex items-start gap-3">
                                                        <MapPin className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-1" />
                                                        <p className="text-sm">GSS Complex, 2nd Floor, 601, 16th Cross Rd, HMT Layout, Vidyaranyapura, Bengaluru, Karnataka 560097</p>
                                                    </div>
                                                </div>
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3">
                                                        <Mail className="w-5 h-5 text-indigo-600" />
                                                        <p className="text-sm font-medium">info@resultprep.com</p>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <Phone className="w-5 h-5 text-indigo-600" />
                                                        <p className="text-sm font-medium">+91-8970007497</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}
