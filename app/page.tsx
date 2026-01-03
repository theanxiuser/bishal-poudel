"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Github, Linkedin, Mail, X, Facebook, Instagram } from "lucide-react"
import Link from "next/link"

const roles = ["Computer Engineer", "Security Researcher", "Full-Stack Developer"]

function TypewriterText() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentText.length < currentRole.length) {
            setCurrentText(currentRole.slice(0, currentText.length + 1))
          } else {
            // Wait before starting to delete
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (currentText.length > 0) {
            setCurrentText(currentText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentRoleIndex])

  return (
    <span className="text-primary">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-8"
      >
        <motion.h1
          className="text-6xl font-bold neon-glow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Bishal Poudel
        </motion.h1>

        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-xl text-muted-foreground">theanxiuser / bishalu</p>
          <p className="text-2xl min-h-[2rem]">
            <TypewriterText />
          </p>
        </motion.div>

        <motion.div
          className="flex justify-center gap-6 pt-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            href="https://github.com/theanxiuser"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <Github className="h-6 w-6" />
          </Link>
          <Link
            href="https://linkedin.com/in/theanxiuser"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link
            href="https://twitter.com/theanxiuser"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <X className="h-6 w-6" />
          </Link>
          <Link
            href="mailto:bishalpoudel607@gmail[.]com" 
            target="_blank"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <Mail className="h-6 w-6" />
          </Link>
          <Link
            href="https://facebook.com/theanxiuser"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <Facebook className="h-6 w-6" />
          </Link>
          <Link
            href="https://instagram.com/theanxiuser"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:neon-glow transition-all duration-300"
          >
            <Instagram className="h-6 w-6" />
          </Link>
        </motion.div>

        <motion.div
          className="flex justify-center gap-8 pt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="/about"
            className="text-lg neon-underline hover:text-primary hover:neon-glow transition-all duration-300"
          >
            About
          </a>
          <a
            href="/portfolio"
            className="text-lg neon-underline hover:text-primary hover:neon-glow transition-all duration-300"
          >
            Portfolio
          </a>
          <a
            href="/contact"
            className="text-lg neon-underline hover:text-primary hover:neon-glow transition-all duration-300"
          >
            Contact
          </a>
        </motion.div>
      </motion.div>
    </div>
  )
}
