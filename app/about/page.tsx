"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1))
          setCurrentIndex(currentIndex + 1)
        }
      },
      delay + currentIndex * 1,
    )

    return () => clearTimeout(timer)
  }, [currentIndex, text, delay])

  return <span>{displayText}</span>
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <h1 className="text-4xl font-bold neon-glow">About</h1>
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            <TypewriterText
              text="I'm Bishal Poudel — also known as theanxiuser and bishalu in the digital world."
              delay={1}
            />
          </p>

          <p>
            <TypewriterText
              text="I believe in the betterment of human life through the power of computing."
              delay={10}
            />
          </p>

          <p>
            <TypewriterText
              text="Guided by Design, Development, Operations, Network, and Security (DDONS), I embrace the hacker ethos — openness, exploration, and a relentless pursuit of truth."
              delay={20}
            />
          </p>

          <p>
            <TypewriterText
              text="My work spans networks, security, and software development, with a growing passion for AI, automation, and quantum technology — building secure, intelligent systems that make a difference."
              delay={30}
            />
          </p>

          <p>
            <TypewriterText
              text="Let’s engineer a smarter, safer, and more meaningful digital future together."
              delay={40}
            />
          </p>
        </div>

      </motion.div>
    </div>
  )
}
