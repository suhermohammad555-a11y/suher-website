import Link from "next/link";
import { ArrowRight, Star, Clock, Briefcase } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col gap-12 pb-12">
            {/* Hero Section */}
            <section className="relative bg-slate-900 text-white py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-brand opacity-10 blur-3xl rounded-full transform -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px]"></div>
                <div className="container mx-auto max-w-5xl relative z-10 flex flex-col items-center text-center gap-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        Elevate Your Career with Expert HR Guidance
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl">
                        With over 5 years of experience as an HR consultant and mentor, I help
                        professionals and organizations achieve their full potential.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <Link
                            href="/contact"
                            className="px-8 py-3 rounded-full bg-primary-600 font-semibold hover:bg-primary-500 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/25"
                        >
                            Start Your Journey
                        </Link>
                        <Link
                            href="/about"
                            className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 font-semibold hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats/Highlights */}
            <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center -mt-16 relative z-20">
                {[
                    { icon: Clock, label: "Experience", value: "5+ Years" },
                    { icon: Briefcase, label: "Current Role", value: "HR Consultant" },
                    { icon: Star, label: "Satisfaction", value: "100% Client Focus" },
                ].map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 flex flex-col items-center gap-3 border border-slate-100"
                    >
                        <div className="p-3 bg-primary-50 text-primary-600 rounded-full">
                            <stat.icon size={24} />
                        </div>
                        <h3 className="font-bold text-slate-900 text-lg">{stat.value}</h3>
                        <p className="text-slate-500 text-sm">{stat.label}</p>
                    </div>
                ))}
            </section>

            {/* Introduction */}
            <section className="container mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6">
                    <h2 className="text-3xl font-bold text-slate-900">
                        Meet Suher Mo
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        As a dedicated HR Mentor and Consultant at <span className="font-semibold text-primary-700">Sagenn Language School</span>,
                        I bring a wealth of practical knowledge and a passion for people development.
                        My mission is to bridge the gap between organizational goals and individual aspirations.
                    </p>
                    <ul className="space-y-3">
                        {[
                            "Personalized Career Coaching",
                            "Resume & Interview Preparation",
                            "Organizational HR Strategy",
                            "Conflict Resolution & Mediation"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-2 h-2 rounded-full bg-secondary-500"></div>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <Link
                        href="/about"
                        className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all mt-4"
                    >
                        Read Full Bio <ArrowRight size={16} />
                    </Link>
                </div>
                <div className="flex-1 relative">
                    <div className="aspect-[4/3] bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl overflow-hidden shadow-2xl skew-y-3 transform hover:skew-y-0 transition-all duration-500">
                        {/* Placeholder for image */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium">
                            [Suher Mo Portrait]
                        </div>
                    </div>
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg max-w-xs border-l-4 border-secondary-500">
                        <p className="text-sm italic text-slate-600">
                            &quot;Success is not just about finding the right job, but about building the right career path.&quot;
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
