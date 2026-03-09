"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export function HomeStudentsSlider() {
    const students = [
        { name: "Abhishek", exam: "CLAT", rank: "AIR 44", img: "/Abhishek.webp" },
        { name: "Preeti", exam: "CLAT", rank: "AIR 91", img: "/Preeti.webp" },
        { name: "Nitya", exam: "AILET", rank: "AIR 9", img: "/Nitya.png" },
        { name: "Jagyansh", exam: "CLAT", rank: "AIR 314", img: "/Jagyansh.png" },
        { name: "Manya", exam: "CLAT", rank: "AIR 450", img: "/Manya.png" },
    ]

    const [currentIndex, setCurrentIndex] = useState(0)

    const handleNext = () => {
        setCurrentIndex((prev) => Math.min(prev + 1, students.length - 3))
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0))
    }

    const visibleStudents = students.slice(currentIndex, currentIndex + 3)

    return (
        <div className="relative flex items-center justify-center w-full max-w-5xl mx-auto mt-12 mb-8">
            <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="absolute -left-4 md:-left-8 z-20 w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-xl border border-slate-100 text-slate-400 hover:text-orange-600 disabled:opacity-0 hover:border-orange-200 hover:scale-110 transition-all duration-300"
            >
                <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full max-w-4xl px-8 md:px-0">
                {visibleStudents.map((student, idx) => (
                    <div key={currentIndex + idx} className="relative group rounded-3xl overflow-hidden aspect-[4/5] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-slate-200 animate-in fade-in zoom-in-95 duration-500">
                        <Image
                            src={student.img}
                            alt={student.name}
                            fill
                            priority={currentIndex === 0}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent p-6 flex flex-col justify-end pointer-events-none z-10">
                            <div className="text-white font-serif tracking-wide text-2xl mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">{student.name}</div>
                            <div className="flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                                <span className={`text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-md ${student.exam === 'CLAT' ? 'bg-orange-500' : 'bg-indigo-500'}`}>{student.exam}</span>
                                <span className={`font-bold text-xs uppercase tracking-widest ${student.exam === 'CLAT' ? 'text-orange-300' : 'text-indigo-200'}`}>{student.rank}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                onClick={handleNext}
                disabled={currentIndex >= students.length - 3}
                className="absolute -right-4 md:-right-8 z-20 w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-xl border border-slate-100 text-slate-400 hover:text-orange-600 disabled:opacity-0 hover:border-orange-200 hover:scale-110 transition-all duration-300"
            >
                <ChevronRight className="w-8 h-8" />
            </button>
        </div>
    )
}
