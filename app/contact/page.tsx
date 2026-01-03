"use client"

import { motion } from "framer-motion"
import { Mail, MapPin, Github, Linkedin, Twitter, X, Facebook, Instagram } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <h1 className="text-4xl font-bold neon-glow">Contact</h1>

        <div className="space-y-8">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <span className="text-lg">bishalpoudel607[@]gmail[.]com</span>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <span className="text-lg">Kathmandu, Nepal</span>
            </div>
          </div>

          <div className="border-t border-border/20 pt-8">
            <p className="text-lg mb-6">Find me online:</p>
            <div className="flex flex-wrap gap-4 sm:gap-6">
              <Link
                href="https://github.com/theanxiuser"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </Link>
              <Link
                href="https://linkedin.com/in/theanxiuser"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span>LinkedIn</span>
              </Link>
              <Link
                href="https://x.com/theanxiuser"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <X className="h-5 w-5" />
                <span>X/Twitter</span>
              </Link>
              <Link
                href="https://facebook.com/theanxiuser"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span>Facebook</span>
              </Link>
              <Link
                href="https://instagram.com/theanxiuser"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span>Instagram</span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
