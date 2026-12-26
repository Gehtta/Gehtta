import type { Metadata } from 'next'
import { Gabarito, Nunito } from 'next/font/google'
import AppRail from '@/components/layout/AppRail'
import './globals.css'

const gabarito = Gabarito({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-gabarito',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-nunito',
})

const description =
  'Blind speed dating for African women who want to get out, meet good men and end up somewhere real. Hear him before you see him.'

export const metadata: Metadata = {
  title: { default: 'Gehtta', template: '%s | Gehtta' },
  description,
  openGraph: { title: 'Gehtta. Hear him before you see him.', description, type: 'website' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${gabarito.variable} ${nunito.variable}`}>
      <body>
        <AppRail />
        {children}
      </body>
    </html>
  )
}
