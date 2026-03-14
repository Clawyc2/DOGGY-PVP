import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DOGGY DEATHMATCH',
  description: 'Solo un degen sobrevive',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-void text-white h-screen overflow-hidden">
        {children}
      </body>
    </html>
  )
}
