"use client";

import { Logo } from "@/components/logo";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Footer() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    router.push("/thank-you");
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="flex flex-col items-center space-y-6 text-center">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs text-center">
              Bengaluru's premier offline coaching institute for CLAT, IPMAT,
              and Management entrance exams. In-person mentorship for students
              dreaming of top NLUs and IIMs.
            </p>
            <div className="flex flex-col gap-2 w-full max-w-[240px] items-center">
              <div className="w-full bg-orange-600/10 border border-orange-600/20 rounded-full px-4 py-2 text-center">
                <p className="text-[10px] text-orange-400 font-bold uppercase tracking-wider whitespace-nowrap">
                  Offline Coaching Since 2023
                </p>
              </div>
              <div className="w-full bg-indigo-600/10 border border-indigo-600/20 rounded-full px-4 py-2 text-center">
                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider whitespace-nowrap">
                  Classroom-Based Learning
                </p>
              </div>
            </div>
            <div className="flex justify-center space-x-4 pt-2">
              <Link
                href="https://www.instagram.com/resultprep_law"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-sm group/social"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.facebook.com/resultprepblr"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-sm group/social"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/resultprep"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-sm group/social"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.youtube.com/@Resultprepblr"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-orange-600 hover:border-orange-600 transition-all duration-300 shadow-sm group/social"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 text-center">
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
                  Blogs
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
          <div className="space-y-6 text-center">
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
          <div className="space-y-6 text-center">
            <h4 className="text-white font-bold text-lg">Get in Touch</h4>
            <ul className="space-y-4 text-sm flex flex-col items-start text-left">
              <li className="flex items-start space-x-3 max-w-[300px] text-left">
                <MapPin className="h-5 w-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500">
                  GSS Complex, 2nd Floor, 601, 16th Cross Rd, HMT Layout,
                  Vidyaranyapura, Bengaluru, Karnataka 560097
                </span>
              </li>
              <li className="flex items-center space-x-3 w-full text-left">
                <Phone className="h-5 w-5 text-orange-400 flex-shrink-0" />
                <a
                  href="tel:+918970007497"
                  className="hover:text-orange-400 transition-colors text-slate-500"
                >
                  +91-8970007497
                </a>
              </li>
              <li className="flex items-center space-x-3 w-full text-left">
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
                <button className="w-full max-w-[200px] bg-orange-600 hover:bg-orange-700 text-white rounded-full py-3 px-6 font-bold text-sm transition-all mx-auto">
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
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-grow h-12 px-5 rounded-full border border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-600"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 px-6 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-bold whitespace-nowrap transition-colors"
              >
                {isSubmitting ? "Subscribing..." : "Subscribe Now"}
              </button>
            </form>
            <p className="text-xs text-slate-500 mt-3">
              Join 5,000+ students already subscribed
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} ResultPrep. All rights reserved.
            Offline Classroom Coaching for Excellence Since 2023.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-orange-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-orange-400 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer >
  );
}
