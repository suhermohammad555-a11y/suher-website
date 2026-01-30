import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import TopBanner from '@/components/TopBanner'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
    title: 'Suher Mo - HR Mentor & Consultant',
    description: 'Experienced HR Mentor and Career Consultant with 5+ years of expertise. Helping professionals grow.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="flex flex-col min-h-screen bg-neutral-50 text-neutral-900 font-sans">
                <TopBanner />
                <Header />
                <main className="flex-grow">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    )
}
