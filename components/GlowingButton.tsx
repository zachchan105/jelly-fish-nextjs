"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles } from "lucide-react"

interface GlowingButtonProps {
  href: string
  children: React.ReactNode
}

export function GlowingButton({ href, children }: GlowingButtonProps) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      <motion.button
        className="relative px-10 py-5 text-xl font-bold text-white rounded-full overflow-hidden group shadow-2xl"
        style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.1em" }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500" />

        {/* Hover brightens */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500 via-purple-400 to-pink-400"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Pulsing outer glow */}
        <motion.div
          className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full blur-md"
          animate={{ opacity: [0.3, 0.65, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <span className="relative z-10 flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5" />
          {children}
        </span>
      </motion.button>
    </Link>
  )
}
