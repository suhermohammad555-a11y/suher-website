import { Mail, Phone, Linkedin, Instagram, Facebook } from "lucide-react";
import Link from "next/link";

export default function TopBanner() {
    return (
        <div className="bg-slate-900 text-slate-200 py-2 text-sm">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
                <div className="flex items-center gap-4">
                    <a
                        href="mailto:suher@tempowebstudio.nl"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                    >
                        <Mail size={16} />
                        <span>suher@tempowebstudio.nl</span>
                    </a>
                    <a
                        href="tel:06871424235"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                    >
                        <Phone size={16} />
                        <span>06-871424235</span>
                    </a>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="#" className="hover:text-white transition-colors">
                        <Linkedin size={18} />
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        <Instagram size={18} />
                    </Link>
                    <Link href="#" className="hover:text-white transition-colors">
                        <Facebook size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
