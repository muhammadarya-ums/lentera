import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Lentera Abhesa',
  description: 'Belajar bahasa Bawean yuk, menghargai budaya menghargai identitas',

  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  // Tambahkan ini agar saat di-share ke WhatsApp/Sosmed logonya ikut ganti
  openGraph: {
    title: 'Lentera Abhesa',
    description: 'Belajar bahasa Bawean yuk, menghargai budaya menghargai identitas',
    url: 'https://lentera-gray.vercel.app/',
    siteName: 'Lentera Abhesa',
    images: [
      
      {
        url: 'https://lentera-gray.vercel.app/icon.png', // Harus URL absolut/lengkap agar dibaca WhatsApp
        width: 1200,
        height: 630,
        alt: 'Lentera Abhesa Logo',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lentera Abhesa',
    description: 'Belajar bahasa Bawean yuk, menghargai budaya menghargai identitas',
    images: ['https://lentera-gray.vercel.app/icon.png'],
  },
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
