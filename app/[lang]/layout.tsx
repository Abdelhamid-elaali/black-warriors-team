import type { Metadata, Viewport } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/ThemeProvider'
import { pageMetadata, SITE_URL } from '@/lib/site-metadata'

import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata('en'),
  generator: 'Next.js',
  applicationName: 'Black Warriors Esports',
  referrer: 'origin-when-cross-origin',
  keywords: ['esports', 'free fire', 'gaming', 'competitive', 'black warriors', 'mena esports', 'tournament'],
  authors: [{ name: 'Black Warriors Team' }],
  creator: 'Black Warriors',
  publisher: 'Black Warriors',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  verification: {
    google: '02q_etg2ynFMxqr60M2bJ1EBvuAhP57Jqu5tSye6GA4',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      {/* Prevent FOUC: apply saved theme before React hydrates */}
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){var t=localStorage.getItem('bw-theme');document.documentElement.classList.add(t==='light'?'light':'dark');})()`
        }} />
      </head>
      <body className="antialiased flex flex-col min-h-screen" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SportsOrganization',
              name: 'Black Warriors',
              alternateName: 'Black Warriors Esports',
              url: SITE_URL,
              logo: `${SITE_URL}/logo.png`,
              sameAs: [
                'https://www.facebook.com/',
                'https://ig.me/j/AbYKdGnbOA-s7r2_/',
                'https://twitter.com/',
                'https://www.youtube.com/@BLACKWARROIRS'
              ]
            })
          }}
        />
        <ThemeProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
