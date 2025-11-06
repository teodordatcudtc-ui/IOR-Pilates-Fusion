import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Preloader from '@/components/Preloader'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'IOR Pilates Fusion - Studio Premium de Pilates în Popești-Leordeni',
  description: 'Descoperă IOR Pilates Fusion, studio premium de pilates în Popești-Leordeni. Clase profesionale, antrenori certificați și un mediu elegant pentru transformarea ta.',
  keywords: 'studio pilates Popești-Leordeni, pilates Drumul Fermei, IOR Pilates Fusion, clase pilates, antrenament pilates, fitness feminin',
  authors: [{ name: 'IOR Pilates Fusion' }],
  openGraph: {
    title: 'IOR Pilates Fusion - Studio Premium de Pilates',
    description: 'Descoperă IOR Pilates Fusion, studio premium de pilates în Popești-Leordeni.',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'IOR Pilates Fusion',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IOR Pilates Fusion - Studio Premium de Pilates',
    description: 'Descoperă IOR Pilates Fusion, studio premium de pilates în Popești-Leordeni.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Preloader />
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

