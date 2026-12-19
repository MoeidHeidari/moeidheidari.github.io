import './globals.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { baseUrl } from './sitemap'
import { Provider } from 'src/components/ui/provider'
import { Box, Flex } from '@chakra-ui/react'
import Navbar from './components/nav'
import React from 'react'

const description = 'Platform engineering, cloud-native infrastructure, distributed systems, AI, open source, and mentorship by Moeid Heidari.'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Moeid Heidari',
    template: '%s | Moeid Heidari',
  },
  description,
  openGraph: {
    title: 'Moeid Heidari',
    description,
    url: baseUrl,
    siteName: 'Moeid Heidari',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon', type: 'image/png' }],
    shortcut: ['/icon'],
    apple: [{ url: '/icon', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const cx = (...classes: string[]) => classes.filter(Boolean).join(' ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning
      lang="en"
      className={cx(
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var d=t==="light"||t==="dark"?t:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var e=document.documentElement;e.classList.remove("light","dark");e.classList.add(d);e.style.colorScheme=d;}catch(_){}})();`,
          }}
        />
      </head>
      <body style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
        <Provider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Flex
            as="header"
            position="sticky"
            top="0"
            w="100%"
            zIndex="sticky"
            className="site-header"
            style={{ backgroundColor: 'var(--nav-bg)' }}
          >
            <Navbar />
          </Flex>
          <main id="main-content">
            <Box
              maxW="1200px"
              mx="auto"
              pt={{ base: 6, md: 10 }}
              px={{ base: 4, md: 8, lg: 12 }}
            >
              {children}
            </Box>
          </main>
          <Box
            maxW="1200px"
            mx="auto"
            pb={{ base: 8, md: 10 }}
            px={{ base: 4, md: 8, lg: 12 }}
          >
            <Footer />
          </Box>
          <Analytics />
          <SpeedInsights />
        </Provider>
      </body>
    </html>
  )
}
