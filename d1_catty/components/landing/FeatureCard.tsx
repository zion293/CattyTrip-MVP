"use client"

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  desc: string
  index: number
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
}

export default function FeatureCard({ icon, title, desc, index }: FeatureCardProps) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group">
        <CardHeader className="pb-4">
          <div className="w-12 h-12 mb-4 text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300">
            {icon}
          </div>
          <CardTitle className="text-xl font-semibold text-white group-hover:text-indigo-100 transition-colors duration-300">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 leading-relaxed">{desc}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
