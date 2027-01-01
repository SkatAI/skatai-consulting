import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Provider } from '@/components/ui/provider'
import { Analytics } from '@/components/analytics/Analytics'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Alexis Perrier - AI from idea to production - Paris',
  description:
    'Expert consulting in MLOps, AI Strategy, and Custom Machine Learning solutions. Helping businesses leverage AI effectively.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider>
          {children}
          <Analytics />
        </Provider>
      </body>
    </html>
  )
}
