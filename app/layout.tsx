import type { Metadata } from 'next'
import { Russo_One, Share_Tech_Mono } from 'next/font/google'
import './globals.css'

const russo = Russo_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-russo',
})

const shareTechMono = Share_Tech_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'DOGGY DEATHMATCH',
  description: 'Solo un degen sobrevive',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${russo.variable} ${shareTechMono.variable}`}>
      <body className="bg-void text-white overflow-hidden h-screen">
        {children}
      </body>
    </html>
  )
}
