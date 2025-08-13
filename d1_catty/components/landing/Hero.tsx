"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import PromptChips from "./PromptChips"
import { motion } from "framer-motion"

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
}

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.3,
      ease: "easeOut",
    },
  },
}

export default function Hero() {
  const handleTryClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const trySection = document.getElementById("try")
    if (trySection) {
      trySection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background - Desktop only */}
      <video
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero.png"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Image Background - Mobile fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{
          backgroundImage: `url('/hero.png')`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[80vh]">
          {/* Left Column - Text & CTA */}
          <motion.div className="text-center md:text-left" initial="hidden" animate="visible" variants={heroVariants}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              여행 계획, 이제
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">
                키워드 몇 개면 끝.
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              야경·가성비·비오는날 같은 한두 가지 조건만 주면, 동선·영업시간·취향까지 자동으로 맞춥니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-8">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  size="lg"
                  className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black dark:focus-visible:ring-offset-gray-900"
                >
                  <Link href="/planner" aria-label="지금 바로 플래너 체험 - 플래너 페이지로 이동">
                    지금 바로 플래너 체험
                  </Link>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#try"
                  onClick={handleTryClick}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black backdrop-blur-sm bg-transparent"
                  aria-label="3초 체험 샘플 입력 - 페이지 내 체험 섹션으로 이동"
                >
                  3초 체험(샘플 입력)
                </a>
              </motion.div>
            </div>

            {/* Sample Prompt Chips */}
            <div className="mt-8">
              <p className="text-sm text-gray-300 mb-4 text-center md:text-left">인기 키워드로 바로 시작해보세요</p>
              <PromptChips />
            </div>
          </motion.div>

          {/* Right Column - Product Screenshot */}
          <motion.div
            className="flex justify-center md:justify-end"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            <div className="relative">
              <img
                src="/hero-shot.png"
                alt="CattyTrip 앱 스크린샷 - 지도와 채팅 인터페이스"
                className="aspect-[4/3] w-full max-w-lg rounded-2xl object-cover shadow-2xl hover:shadow-3xl transition-shadow duration-300"
                loading="eager"
              />
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-sky-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/30 dark:border-gray-300/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 dark:bg-gray-300/60 rounded-full mt-2 animate-pulse" />
        </div>
      </motion.div>
    </section>
  )
}
