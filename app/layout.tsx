import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ujjwal Singh - Full-Stack Developer & UI/UX Designer",
  description:
    "Experienced full-stack developer and UI/UX designer specializing in React, Next.js, and modern web technologies. Available for freelance projects and full-time opportunities.",
  generator: "v0.app",
  keywords: [
    "full-stack developer",
    "UI/UX designer",
    "React developer",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "web development",
    "portfolio",
    "freelance developer",
    "San Francisco developer",
  ],
  authors: [{ name: "Ujjwal Singh", url: "https://ujjwalsingh.dev" }],
  creator: "Ujjwal Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://johndoe.dev",
    title: "Ujjwal Singh - Full-Stack Developer & UI/UX Designer",
    description:
      "Experienced full-stack developer and UI/UX designer specializing in React, Next.js, and modern web technologies.",
    siteName: "Ujjwal Singh Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ujjwal Singh - Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ujjwal Singh - Full-Stack Developer & UI/UX Designer",
    description:
      "Experienced full-stack developer and UI/UX designer specializing in React, Next.js, and modern web technologies.",
    images: ["/og-image.png"],
    creator: "@johndoe",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0891b2" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {children}
            <Toaster />
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
