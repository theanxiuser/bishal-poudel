import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export const metadata: Metadata = {
  title: "Bishal Poudel | theanxiuser • bishalu",
  description: "Bishal Poudel (aka theanxiuser / bishalu) - Computer Engineer, Security Researcher, Hacker and Developer based in Kathmandu, Nepal.",
  keywords: [
    "Bishal Poudel",
    "bishal",
    "theanxiuser",
    "bishalu",
    "computer engineer",
    "security researcher",
    "hacker",
    "developer",
    "Kathmandu",
    "Nepal",
  ],
  authors: [{ name: "Bishal Poudel", url: "https://www.bishall.com.np" }],
  metadataBase: new URL("https://www.bishall.com.np"),
  alternates: {
    canonical: "https://www.bishall.com.np",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.bishall.com.np",
    title: "Bishal Poudel | theanxiuser • bishalu",
    description: "Computer Engineer • Security Researcher • Developer • Kathmandu, Nepal",
    siteName: "Bishal Poudel",
    images: [
      {
        url: "https://www.bishall.com.np/bishal-poudel.jpg",
        width: 1200,
        height: 630,
        alt: "Bishal Poudel | theanxiuser • bishalu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@theanxiuser",
    creator: "@theanxiuser",
    title: "Bishal Poudel | theanxiuser • bishalu",
    description:
      "Computer Engineer • Security Researcher • Hacker • Developer • Kathmandu, Nepal",
    images: ["https://www.bishall.com.np/bishal-poudel.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/bishal-poudel.jpg" type="image/x-icon" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "name": "Bishal Poudel Portfolio",
                  "url": "https://www.bishall.com.np",
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://www.bishall.com.np/search?q={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "WebPage",
                  "name": "Bishal Poudel - Computer Engineer & Security Researcher",
                  "url": "https://www.bishall.com.np",
                  "description": "Computer Engineer • Security Researcher • Hacker • Developer based in Kathmandu, Nepal.",
                  "datePublished": "2025-09-14",
                  "dateModified": "2025-09-14",
                  "mainEntity": {
                    "@type": "Person",
                    "name": "Bishal Poudel",
                    "alternateName": ["theanxiuser", "bishalu"],
                    "url": "https://www.bishall.com.np",
                    "sameAs": [
                      "https://github.com/theanxiuser",
                      "https://www.linkedin.com/in/theanxiuser",
                      "https://x.com/theanxiuser",
                      "https://www.researchgate.net/profile/Bishal-Poudel-16"
                    ],
                    "jobTitle": "Computer Engineer, Security Researcher, Hacker, Developer",
                    "description": "Computer Engineer • Security Researcher • Developer • Kathmandu, Nepal",
                    "image": "https://www.bishall.com.np/bishal-poudel.jpg",
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Kathmandu",
                      "addressCountry": "NP"
                    }
                  }
                }
              ]
            }),
          }}
        />
      </head>

      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>

        <Header />

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  )
}
