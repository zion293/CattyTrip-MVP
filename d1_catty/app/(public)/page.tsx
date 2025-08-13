"use client"

import { useState, useEffect } from "react"
import Hero from "@/components/landing/Hero"
import FeatureCard from "@/components/landing/FeatureCard"
import PromptChips from "@/components/landing/PromptChips"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  CalendarIcon,
  MapPinIcon,
  SparklesIcon,
  ClockIcon,
  UserGroupIcon,
  ShareIcon,
} from "@heroicons/react/24/outline"

const features = [
  {
    icon: <CalendarIcon className="w-full h-full" />,
    title: "비수기 특화",
    desc: "항공·숙소가 저렴한 시기 중심 추천",
  },
  {
    icon: <SparklesIcon className="w-full h-full" />,
    title: "이벤트 결합",
    desc: "공연·축제·스포츠 관람 + 주변 동선",
  },
  {
    icon: <MapPinIcon className="w-full h-full" />,
    title: "AI 여행비서",
    desc: "키워드→자동 동선(시간창·선호도 반영)",
  },
  {
    icon: <ClockIcon className="w-full h-full" />,
    title: "오프라인 추정",
    desc: "외부 API 없이도 빠른 이동시간 추정",
  },
  {
    icon: <UserGroupIcon className="w-full h-full" />,
    title: "간단 3스텝",
    desc: "키워드 선택 → 자동 계획 → 공유/저장",
  },
  {
    icon: <ShareIcon className="w-full h-full" />,
    title: "커뮤니티",
    desc: "실사용자 팁과 코스 공유",
  },
]

const steps = [
  {
    number: "01",
    title: "키워드 선택",
    desc: "야경, 가성비, 비오는날 등 원하는 조건을 선택하세요",
  },
  {
    number: "02",
    title: "자동 동선 생성",
    desc: "AI가 시간, 거리, 취향을 고려해 최적의 동선을 만들어드려요",
  },
  {
    number: "03",
    title: "공유/저장",
    desc: "완성된 계획을 저장하고 친구들과 공유해보세요",
  },
]

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-white">
                CattyTrip
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/planner" className="text-white hover:text-indigo-300 transition-colors duration-200">
                플래너
              </Link>
              <Link href="/auth/sign-in" className="text-white hover:text-indigo-300 transition-colors duration-200">
                로그인
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Try Section with Sample Prompts */}
      <section id="try" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">3초 체험해보세요</h2>
            <p className="text-xl text-gray-300 mb-12">아래 키워드를 클릭하면 바로 여행 계획이 시작됩니다</p>
            <PromptChips />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">왜 CattyTrip인가요?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              복잡한 여행 계획을 간단하게 만들어주는 6가지 핵심 기능
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                desc={feature.desc}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">어떻게 작동하나요?</h2>
            <p className="text-xl text-gray-300">단 3단계로 완성되는 스마트한 여행 계획</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              오늘, 가장 쉬운 여행 계획을 시작해보세요.
            </h2>
            <p className="text-xl text-gray-200 mb-8">키워드 몇 개만으로 완벽한 여행 계획이 완성됩니다</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                size="lg"
                className="bg-white text-indigo-900 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-900"
              >
                <Link href="/planner" aria-label="지금 바로 여행 계획 시작하기">
                  지금 바로 시작하기
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link href="/" className="text-2xl font-bold text-white mb-4 inline-block">
              CattyTrip
            </Link>
            <p className="text-gray-400 mb-6">AI와 함께하는 스마트한 여행 계획</p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                개인정보처리방침
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                이용약관
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                문의하기
              </Link>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-gray-500 text-sm">© 2024 CattyTrip. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
