"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { SAMPLE_PROMPTS } from "@/lib/landing/samplePrompts"
import { motion } from "framer-motion"

const chipVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
}

export default function PromptChips() {
  const router = useRouter()

  const handleChipClick = (query: string) => {
    router.push(`/planner?preset=${query}`)
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SAMPLE_PROMPTS.map((prompt, index) => (
        <motion.div
          key={prompt.query}
          custom={index}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={chipVariants}
        >
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleChipClick(prompt.query)}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30 backdrop-blur-sm transition-all duration-300 hover:scale-105 focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black dark:focus-visible:ring-offset-gray-900"
            aria-label={`${prompt.label} 여행 계획 시작하기`}
          >
            {prompt.label}
          </Button>
        </motion.div>
      ))}
    </div>
  )
}
