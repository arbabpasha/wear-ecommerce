import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from 'sonner'
import './globals.css'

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
  title: {
    default: 'Veltrix Wear | Premium Fashion',
    template: '%s | Veltrix Wear',
  },
  description: 'Discover premium fashion for the modern individual. Crafted with care, designed for life. Shop our curated collection of luxury clothing and accessories.',
  keywords: ['fashion', 'luxury clothing', 'premium wear', 'designer fashion', 'menswear', 'womenswear'],
  authors: [{ name: 'Veltrix Wear' }],
  creator: 'Veltrix Wear',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://veltrix.com',
    siteName: 'Veltrix Wear',
    title: 'Veltrix Wear | Premium Fashion',
    description: 'Discover premium fashion for the modern individual. Crafted with care, designed for life.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Veltrix Wear | Premium Fashion',
    description: 'Discover premium fashion for the modern individual.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-background">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster 
            position="bottom-right" 
            richColors 
            closeButton
          />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
