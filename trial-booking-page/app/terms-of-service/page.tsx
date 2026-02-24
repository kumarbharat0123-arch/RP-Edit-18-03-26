import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Scale, FileText, CheckCircle, AlertCircle, Mail, Phone, MapPin, ShieldCheck, Globe, CreditCard, UserX, Gavel, BookOpen, MessageSquare } from "lucide-react"

export default function TermsOfService() {
    const sections = [
        {
            icon: Globe,
            title: "1. Use of Website",
            content: (
                <div className="space-y-4">
                    <p>You agree to use this website only for lawful purposes and in a manner that does not:</p>
                    <ul className="space-y-3 text-slate-600">
                        <li className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">1</div>
                            <p>Violate any applicable laws or regulations</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">2</div>
                            <p>Infringe the rights of others</p>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold">3</div>
                            <p>Disrupt or interfere with the website's functioning</p>
                        </li>
                    </ul>
                </div>
            ),
        },
        {
            icon: BookOpen,
            title: "2. Services Offered",
            content: (
                <div className="space-y-4">
                    <p>ResultPrep provides:</p>
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            "Coaching and educational services",
                            "Study material and academic support",
                            "Online and/or offline classes",
                        ].map((item, i) => (
                            <div key={i} className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 text-center">
                                <p className="text-sm font-medium text-slate-700">{item}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm italic text-slate-500 mt-4">We reserve the right to modify, suspend, or discontinue any service without prior notice.</p>
                </div>
            ),
        },
        {
            icon: FileText,
            title: "3. Registration and User Information",
            content: (
                <div className="space-y-4">
                    <p>To access certain services, you may be required to provide accurate information including Name, Contact details, and Educational information.</p>
                    <p className="font-bold text-slate-900 mt-4">You agree:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>To provide true and complete information</li>
                        <li>To update details when necessary</li>
                    </ul>
                </div>
            ),
        },
        {
            icon: CreditCard,
            title: "4. Fees, Payments and Refund Policy",
            content: (
                <div className="space-y-4">
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3 p-4 bg-orange-50/50 rounded-2xl border border-orange-100 text-slate-700">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">!</div>
                            <p>All fees must be paid as per the prescribed structure.</p>
                        </li>
                        <li className="flex items-start gap-3 p-4 bg-orange-50/50 rounded-2xl border border-orange-100 text-slate-700">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">!</div>
                            <p>Payments once made are non-refundable, except at our sole discretion or where required by law.</p>
                        </li>
                        <li className="flex items-start gap-3 p-4 bg-orange-50/50 rounded-2xl border border-orange-100 text-slate-700">
                            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">!</div>
                            <p>We reserve the right to revise fees at any time.</p>
                        </li>
                    </ul>
                </div>
            ),
        },
        {
            icon: ShieldCheck,
            title: "5. Intellectual Property",
            content: (
                <div className="space-y-4">
                    <p>All content on this website (Study material, Videos, Notes, Website content) is the property of ResultPrep.</p>
                    <div className="bg-slate-900 text-white p-6 rounded-2xl">
                        <p className="font-bold mb-3 text-indigo-300">You may not:</p>
                        <ul className="list-disc pl-6 space-y-2 text-slate-300">
                            <li>Copy, reproduce, distribute, or modify content</li>
                            <li>Share paid material with others</li>
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            icon: Scale,
            title: "6. Student Conduct",
            content: (
                <div className="space-y-4">
                    <p>Users/students agree not to misuse material, engage in disruptive behaviour, or record classes without permission.</p>
                    <p className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                        Violation may result in suspension or termination without refund.
                    </p>
                </div>
            ),
        },
        {
            icon: AlertCircle,
            title: "7. Limitation of Liability",
            content: (
                <div className="space-y-4">
                    <p>ResultPrep does not guarantee specific exam results or success at all times. We shall not be liable for any indirect or consequential losses arising from the use of our services.</p>
                </div>
            ),
        },
        {
            icon: UserX,
            title: "9. Termination",
            content: (
                <p>We reserve the right to suspend or terminate access if a user violates these Terms.</p>
            ),
        },
        {
            icon: Gavel,
            title: "12. Governing Law",
            content: (
                <p>These Terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts at Bangalore, Karnataka.</p>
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
                        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">Terms of Service</h1>
                        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
                            Effective as of 23 February, 2026
                        </p>
                    </div>
                </section>

                {/* content Section - Single Row Layout */}
                <section className="py-24 bg-slate-50/30">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 md:p-16 space-y-16">
                            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-serif text-center max-w-3xl mx-auto italic">
                                "Welcome to ResultPrep. By accessing or using our website and services, you agree to comply with and be bound by the following Terms of Service."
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

                                {/* Manual placement for remaining simple sections */}
                                <div className="flex flex-col md:flex-row gap-8 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <MessageSquare className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-4 flex-grow">
                                        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">10. Privacy</h2>
                                        <p className="text-slate-600 leading-relaxed">Your use of our services is also governed by our Privacy Policy.</p>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row gap-8 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <RefreshCw className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-4 flex-grow">
                                        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">11. Changes to Terms</h2>
                                        <p className="text-slate-600 leading-relaxed">We may update these Terms from time to time. Continued use constitutes acceptance of the revised terms.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Final Section - 13. Contact Us */}
                            <div className="pt-20 border-t border-slate-100">
                                <div className="flex flex-col md:flex-row gap-8 items-start group">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center flex-shrink-0 text-white shadow-lg">
                                        <Mail className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-8 flex-grow">
                                        <h2 className="text-2xl md:text-3xl font-serif text-slate-900">13. Contact Information</h2>
                                        <div className="text-slate-600 space-y-6">
                                            <p>For any queries, please contact:</p>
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

function RefreshCw(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M3 21v-5h5" />
        </svg>
    )
}
