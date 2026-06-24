import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EcoLoop AI - Waste to Resource Marketplace',
  description: 'Transform waste into resources through AI-powered matching and intelligent marketplace solutions. Join the circular economy revolution.',
  keywords: ['waste management', 'circular economy', 'AI marketplace', 'sustainability', 'recycling'],
  authors: [{ name: 'EcoLoop AI Team' }],
  openGraph: {
    title: 'EcoLoop AI - Waste to Resource Marketplace',
    description: 'Transform waste into resources through AI-powered matching and intelligent marketplace solutions.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoLoop AI - Waste to Resource Marketplace',
    description: 'Transform waste into resources through AI-powered matching and intelligent marketplace solutions.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#10B981',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-neutral-50 antialiased">
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

// Made with Bob
