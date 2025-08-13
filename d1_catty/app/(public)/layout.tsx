import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "@/app/globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "CattyTrip — AI 여행비서",
  description: "AI와 30초 만에 완성하는 초개인화 여행 계획",
  keywords: "AI 여행, 여행 계획, 개인화 플래너, 지도 기반 여행, 채팅 여행 플래너",
  openGraph: {
    title: "CattyTrip — AI 여행비서",
    description: "AI와 30초 만에 완성하는 초개인화 여행 계획",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "CattyTrip - AI 여행비서",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CattyTrip — AI 여행비서",
    description: "AI와 30초 만에 완성하는 초개인화 여행 계획",
    images: ["/og.png"],
  },
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={`${geist.variable} ${geistMono.variable} antialiased`}>
      <body className="antialiased">
        <main>{children}</main>
      </body>
    </html>
  )
}
