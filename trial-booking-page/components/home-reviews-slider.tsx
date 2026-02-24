"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

export function HomeReviewsSlider() {
    const allReviews = [
        { name: "Adarsh kumar", rating: 5, date: "1 month ago", text: "Focused and practical exam preparation... teachers explain concepts clearly... study material is well planned.", initials: "AK" },
        { name: "Akhilesh Krishna", rating: 5, date: "5 months ago", text: "Promising coaching for Law... management team has experience with Supreme Court and ISRO.", initials: "AK" },
        { name: "Pranesh K", rating: 5, date: "3 months ago", text: "Committed staff to empower students... great job Chinmoy and Bharat.", initials: "PK" },
        { name: "mrinal mayank", rating: 5, date: "1 year ago", text: "Guidance from experienced professionals associated with ISRO and Harvard lecturers. Unparalleled learning experience.", initials: "MM" },
        { name: "Nagaraj B", rating: 5, date: "5 months ago", text: "Very good results and highly professional environment.", initials: "NB" },
        { name: "Ganesh a Gowda", rating: 5, date: "11 months ago", text: "Amazing facilities and excellent mentorship for competitive exams. The staff is very supportive and the environment is perfect for learning.", initials: "GG" },
        { name: "kumar shubham", rating: 5, date: "9 months ago", text: "Great place for CLAT and IPMAT preparation. Highly recommended for anyone serious about their career.", initials: "KS" },
        { name: "Umang Bansal", rating: 5, date: "9 months ago", text: "Excellent faculty and personalized attention to every student. The mentors go above and beyond.", initials: "UB" },
        { name: "Manav Umashankar", rating: 5, date: "5 months ago", text: "One of the best institutes in Bangalore for law entrance exams.", initials: "MU" },
        { name: "Kaif ali Khan", rating: 5, date: "5 months ago", text: "The study environment is very motivating and competitive.", initials: "KK" },
    ]

    const [currentIndex, setCurrentIndex] = useState(0)

    // Use up to 3 columns, depending on screen width. But statically showing 3.
    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, allReviews.length - 3))
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0))
    }

    const visibleReviews = allReviews.slice(currentIndex, currentIndex + 3)

    return (
        <div className="relative flex items-center justify-center min-h-[400px]">
            <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="absolute -left-4 md:-left-16 z-20 w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-xl border border-slate-100 text-slate-400 hover:text-orange-600 disabled:opacity-0 hover:border-orange-200 hover:scale-110 transition-all duration-300"
            >
                <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                {visibleReviews.map((review, idx) => (
                    <div key={currentIndex + idx} className="break-inside-avoid group cursor-default pt-8 pb-4 animate-in fade-in zoom-in-95 duration-500">
                        <div className="relative h-full flex flex-col">
                            {/* Floating Initials Badge */}
                            <div className="absolute -top-6 left-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-indigo-600 p-[2px] shadow-xl transform group-hover:-translate-y-2 transition-transform duration-500 z-10">
                                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center text-slate-800 font-bold text-lg">
                                    {review.initials}
                                </div>
                            </div>

                            {/* Speech Bubble Card */}
                            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] p-8 pt-12 transition-all duration-500 relative h-full flex flex-col">
                                {/* Decorative Background Quote */}
                                <span className="absolute top-6 right-8 text-8xl font-serif text-slate-50 select-none pointer-events-none opacity-50 group-hover:text-orange-50 transition-colors">"</span>

                                <div className="flex mb-6">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <p className="text-slate-600 text-[15px] leading-relaxed italic relative z-10 mb-8 flex-grow">
                                    {review.text}
                                </p>

                                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">{review.name}</div>
                                        <div className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">{review.date}</div>
                                    </div>
                                    <div className="flex items-center gap-1.5 grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100">
                                        <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="h-3 object-contain" />
                                    </div>
                                </div>

                                {/* Speech Bubble Pointer */}
                                <div className="absolute -bottom-3 left-12 w-6 h-6 bg-white border-r border-b border-slate-100 rotate-45 rounded-sm"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={handleNext}
                disabled={currentIndex >= allReviews.length - 3}
                className="absolute -right-4 md:-right-16 z-20 w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-xl border border-slate-100 text-slate-400 hover:text-orange-600 disabled:opacity-0 hover:border-orange-200 hover:scale-110 transition-all duration-300"
            >
                <ChevronRight className="w-8 h-8" />
            </button>
        </div>
    )
}
