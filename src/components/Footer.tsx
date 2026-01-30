import Link from "next/link";
import { Mail, Phone, Linkedin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <Link href="/" className="text-2xl font-bold text-white mb-4 block">
                        Suher Mo
                    </Link>
                    <p className="max-w-xs text-sm">
                        Empowering professionals to navigate their careers with confidence.
                        Expert HR mentoring and career coaching.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link href="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-white transition-colors">
                                About Me
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-white transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-white">Contact</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <Mail className="mt-1 flex-shrink-0 text-primary-500" />
                            <span>suher@tempowebstudio.nl</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Phone className="mt-1 flex-shrink-0 text-primary-500" />
                            <span>06-871424235</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4 text-white">Social</h3>
                    <div className="flex gap-4">
                        <a href="#" className="p-2 rounded-full bg-slate-800 text-white hover:bg-primary-600 transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="p-2 rounded-full bg-slate-800 text-white hover:bg-primary-600 transition-colors">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="p-2 rounded-full bg-slate-800 text-white hover:bg-primary-600 transition-colors">
                            <Facebook size={20} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
                &copy; {new Date().getFullYear()} Suher Mo. All rights reserved.
            </div>
        </footer>
    );
}
