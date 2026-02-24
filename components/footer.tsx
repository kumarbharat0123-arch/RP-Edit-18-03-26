import { Logo } from "@/components/logo";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
} from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Logo size="default" showTagline={true} />
            </Link>
            <p className="text-sm leading-relaxed text-slate-500">
              Bengaluru's premier offline coaching institute for CLAT, IPMAT,
              and Management entrance exams. In-person mentorship for students
              dreaming of top NLUs and IIMs.
            </p>
            <div className="space-y-2">
              <div className="inline-block bg-orange-600/10 border border-orange-600/20 rounded-full px-3 py-1">
                <p className="text-xs text-orange-400 font-bold uppercase tracking-wide">
                  Offline Coaching Since 2019
                </p>
              </div>
              <div className="inline-block bg-indigo-600/10 border border-indigo-600/20 rounded-full px-3 py-1 ml-2">
                <p className="text-xs text-indigo-400 font-bold uppercase tracking-wide">
                  Classroom-Based Learning
                </p>
              </div>
            </div>
            <div className="flex space-x-4">
              <Link
                href="https://instagram.com/resultprep"
                target="_blank"
                className="hover:text-orange-400 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://facebook.com/resultprep"
                target="_blank"
                className="hover:text-orange-400 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://linkedin.com/company/resultprep"
                target="_blank"
                className="hover:text-orange-400 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com/resultprep"
                target="_blank"
                className="hover:text-orange-400 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-orange-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-orange-400 transition-colors"
                >
                  About ResultPrep
                </Link>
              </li>
              <li>
                <Link
                  href="/results"
                  className="hover:text-orange-400 transition-colors"
                >
                  Our Results
                </Link>
              </li>
              <li>
                <Link
                  href="/faculty"
                  className="hover:text-orange-400 transition-colors"
                >
                  Our Faculty
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-orange-400 transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-orange-400 transition-colors"
                >
                  Blog & Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="hover:text-orange-400 transition-colors"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Our Programs</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/clat"
                  className="hover:text-orange-400 transition-colors"
                >
                  CLAT Preparation
                </Link>
              </li>
              <li>
                <Link
                  href="/ailet"
                  className="hover:text-orange-400 transition-colors"
                >
                  AILET (NLU Delhi)
                </Link>
              </li>
              <li>
                <Link
                  href="/ipmat"
                  className="hover:text-orange-400 transition-colors"
                >
                  IPMAT Coaching
                </Link>
              </li>
              <li>
                <Link
                  href="/cuet"
                  className="hover:text-orange-400 transition-colors"
                >
                  CUET Commerce
                </Link>
              </li>
              <li>
                <Link
                  href="/ipmat-cuet-christ"
                  className="hover:text-orange-400 transition-colors"
                >
                  Integrated Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-orange-400 transition-colors"
                >
                  Fee Structure
                </Link>
              </li>
              <li>
                <Link
                  href="/compare-batches"
                  className="hover:text-orange-400 transition-colors"
                >
                  Compare Batches
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg">Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500">
                  GSS Complex, 2nd Floor, 601, 16th Cross Rd, HMT Layout,
                  Vidyaranyapura, Bengaluru, Karnataka 560097
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400 flex-shrink-0" />
                <a
                  href="tel:+918970007497"
                  className="hover:text-orange-400 transition-colors text-slate-500"
                >
                  +91-8970007497
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400 flex-shrink-0" />
                <a
                  href="mailto:resultpreptutorial@gmail.com"
                  className="hover:text-orange-400 transition-colors text-slate-500"
                >
                  resultpreptutorial@gmail.com
                </a>
              </li>
            </ul>
            <div className="pt-4">
              <Link href="/contact">
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-full py-3 px-6 font-bold text-sm transition-all">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-slate-800">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-serif text-white mb-4">
              Stay Updated with Weekly Tips
            </h3>
            <p className="text-slate-400 mb-6">
              Get expert preparation strategies, exam updates, and exclusive
              resources delivered to your inbox every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow h-12 px-5 rounded-full border border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
              />
              <button className="h-12 px-6 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold whitespace-nowrap transition-colors">
                Subscribe Now
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Join 5,000+ students already subscribed
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} ResultPrep. All rights reserved.
            Offline Classroom Coaching for Excellence Since 2019.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-orange-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-orange-400 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
