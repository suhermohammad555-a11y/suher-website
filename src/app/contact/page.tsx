"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        // Simulate form submission
        setTimeout(() => {
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-brand">
                            Get in Touch
                        </h1>
                        <p className="text-lg text-slate-600">
                            Ready to take the next step in your career? Contact me for a consultation or mentorship program. I&apos;m here to help you succeed.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900">Email Me</h3>
                                <a href="mailto:suher@tempowebstudio.nl" className="text-primary-600 hover:underline">
                                    suher@tempowebstudio.nl
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                            <div className="w-12 h-12 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <Phone size={20} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900">Call Me</h3>
                                <a href="tel:06871424235" className="text-secondary-600 hover:underline">
                                    06-871424235
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                            <div className="w-12 h-12 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900">Visit Me</h3>
                                <p className="text-slate-600">
                                    Sagenn Language School<br />
                                    (Consultation by appointment)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                    <h2 className="text-2xl font-bold mb-6 text-slate-900">Send a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                required
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                                placeholder="How can I help you?"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={status === "submitting" || status === "success"}
                            className={`w-full py-4 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 ${status === "success"
                                ? "bg-green-500 hover:bg-green-600"
                                : "bg-gradient-to-r from-primary-600 to-secondary-600 hover:opacity-90 hover:scale-[1.02]"
                                }`}
                        >
                            {status === "submitting" ? (
                                "Sending..."
                            ) : status === "success" ? (
                                "Message Sent!"
                            ) : (
                                <>Send Message <Send size={18} /></>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
