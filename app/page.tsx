'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FaYoutube, FaDiscord, FaTwitter } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useState, useEffect } from 'react'
import { FiCopy, FiCheck } from 'react-icons/fi'
import { GlowingButton } from '@/components/GlowingButton'

// ─── Constants ──────────────────────────────────────────────────
const CONTRACT_ADDRESS = "GFreY9SAUz96P7qkF19A4dtA4TmZgtL9Gmu8gV9Kpump"

const FEATURES = [
  { title: "Fair Launch on Pump.fun",  description: "Ensuring a level playing field for all participants from the start.",                         icon: "🚀" },
  { title: "No Pre-sale",              description: "Equal opportunity for everyone to acquire tokens at launch.",                                  icon: "🔒" },
  { title: "Dedicated Core Team",      description: "A committed group of professionals working tirelessly for the project's success.",             icon: "👥" },
  { title: "Disclosed Team Wallets",   description: "Transparency in token distribution and team holdings.",                                        icon: "💼" },
  { title: "Weekly Livestreams",       description: "Regular updates and engagement with the community to maintain transparency.",                  icon: "📺" },
]

const TEAM = [
  { name: "Brandon",   role: "Captain",    image: "/team-1.jpg" },
  { name: "NubMan",    role: "First Mate", image: "/team-2.jpg" },
  { name: "Logan",     role: "Rigger",     image: "/team-3.jpg" },
  { name: "DeckHandz", role: "Bosun",      image: "/team-4.jpg" },
]

const PLATFORMS = [
  { name: "Raydium", label: "Trade on Raydium", href: "https://raydium.io/swap/?inputCurrency=sol&outputCurrency=4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R&fixed=in&inputMint=sol&outputMint=GFreY9SAUz96P7qkF19A4dtA4TmZgtL9Gmu8gV9Kpump", icon: "/raydium.svg" },
  { name: "Jupiter", label: "Trade on Jupiter",  href: "https://jup.ag/swap/SOL-GFreY9SAUz96P7qkF19A4dtA4TmZgtL9Gmu8gV9Kpump",                                                                                                          icon: "/jupiter.svg" },
  { name: "Birdeye", label: "View on Birdeye",   href: "https://www.birdeye.so/token/GFreY9SAUz96P7qkF19A4dtA4TmZgtL9Gmu8gV9Kpump?chain=solana",                                                                                         icon: "/birdseye.png" },
]

// ─── Helpers ────────────────────────────────────────────────────

/** Bebas Neue heading wrapper */
const Bebas = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span style={{ fontFamily: "var(--font-bebas)" }} className={className}>
    {children}
  </span>
)

/**
 * Wave divider — place as the LAST child of a section.
 * `fill` = the background colour of the section that follows.
 */
function Wave({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full block"
      preserveAspectRatio="none"
      style={{ display: "block", marginBottom: -1 }}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,45 C200,90 400,0 600,45 C800,90 1000,0 1200,45 C1320,68 1380,30 1440,45 L1440,90 L0,90 Z"
      />
    </svg>
  )
}

// ─── Page ───────────────────────────────────────────────────────
export default function Home() {
  const [copied, setCopied]     = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => { setIsClient(true) }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isClient) return null

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#0d0818" }}>

      {/* ══════════════════════════════════════════
          HEADER
      ══════════════════════════════════════════ */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{ background: "rgba(13,8,24,0.92)", borderColor: "rgba(109,40,217,0.25)" }}
      >
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">

          <Link href="/" className="flex items-center gap-2">
            <Image src="/jelly-removebg-preview.png" alt="JFC" width={34} height={34} />
            <Bebas className="text-2xl text-purple-400 leading-none">Jelly Fish Coin</Bebas>
          </Link>

          <nav>
            <ul className="flex items-center gap-5 sm:gap-7">
              {(["About", "Features", "Team"] as const).map((item) => (
                <li key={item} className="hidden sm:block">
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-bold text-gray-400 hover:text-purple-400 transition-colors uppercase tracking-wider"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://discord.gg/XNFstnBRfY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-purple-700 hover:bg-purple-600 active:scale-95 text-white text-sm font-bold px-4 py-1.5 rounded-full transition-all shadow-md shadow-purple-900/40"
                >
                  Discord
                </a>
              </li>
            </ul>
          </nav>

        </div>
      </header>

      <main>

        {/* ══════════════════════════════════════════
            HERO
        ══════════════════════════════════════════ */}
        <section
          id="about"
          className="relative overflow-hidden"
          style={{ background: "#0d0818" }}
        >
          {/* Radial purple glow behind jellyfish */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(109,40,217,0.18) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />
          {/* Edge blobs */}
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(88,28,135,0.15)" }} aria-hidden="true" />
          <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(168,85,247,0.08)" }} aria-hidden="true" />

          <div className="container relative z-10 mx-auto px-4 py-16 sm:py-28 text-center">

            {/* Floating jellyfish */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-4"
            >
              <Image
                src="/jelly-removebg-preview.png"
                alt="Jelly Fish Coin"
                width={220}
                height={220}
                className="mx-auto"
                style={{ filter: "drop-shadow(0 0 48px rgba(168,85,247,0.5))" }}
                priority
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-6xl sm:text-8xl leading-none mb-3 tracking-wider"
              style={{ fontFamily: "var(--font-bebas)", color: "#c084fc" }}
            >
              Jelly Fish Coin
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base sm:text-lg max-w-lg mx-auto mb-10 italic leading-relaxed"
            >
              A vibrant community token built by the Jelly Gang on Solana.
              Dive in &mdash; the water&apos;s warm.
            </motion.p>

            {/* Contract address */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex flex-col sm:flex-row items-center gap-3 rounded-2xl px-5 py-4 mb-10 max-w-full"
              style={{
                background: "#1c1040",
                border: "2px dashed rgba(168,85,247,0.5)",
                boxShadow: "0 0 32px rgba(109,40,217,0.15)",
              }}
            >
              <span
                className="text-[11px] text-purple-400 uppercase tracking-[0.18em] shrink-0 whitespace-nowrap"
                style={{ fontFamily: "var(--font-bebas)" }}
              >
                Contract Address
              </span>
              <code
                className="text-xs sm:text-sm text-purple-200 break-all"
                style={{ fontFamily: "var(--font-geist-mono)" }}
              >
                {CONTRACT_ADDRESS}
              </code>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={copyToClipboard}
                      aria-label="Copy contract address"
                      className="shrink-0 p-2 rounded-xl transition-all"
                      style={{
                        background: copied ? "#7c3aed" : "rgba(109,40,217,0.25)",
                        color: copied ? "white" : "#c084fc",
                      }}
                    >
                      {copied ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{copied ? "Copied!" : "Copy to clipboard"}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </motion.div>

            {/* Trading buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row justify-center gap-3"
            >
              {PLATFORMS.map((p, i) => (
                <Link
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition-all hover:-translate-y-0.5 active:scale-95"
                  style={
                    i === 0
                      ? { background: "#7c3aed", color: "white", boxShadow: "0 4px 20px rgba(124,58,237,0.4)" }
                      : i === 1
                      ? { background: "#6d28d9", color: "white", boxShadow: "0 4px 20px rgba(109,40,217,0.4)" }
                      : { background: "#1c1040", color: "#c084fc", border: "2px solid rgba(168,85,247,0.4)" }
                  }
                >
                  {/* Use native img so the icon always renders regardless of size/format */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.icon} alt={p.name} width={18} height={18} className="rounded-sm flex-shrink-0" style={{ objectFit: "contain" }} />
                  {p.label}
                </Link>
              ))}
            </motion.div>

          </div>
          {/* No wave — hero flows directly into the portal banner (both dark) */}
        </section>

        {/* ══════════════════════════════════════════
            PORTAL BANNER
            Note: padding lives on the inner div so the
            wave SVG sits flush at the section bottom.
        ══════════════════════════════════════════ */}
        <section
          className="relative bg-cover bg-center"
          style={{ backgroundImage: "url('/jellybanner.webp')" }}
        >
          <div className="absolute inset-0" style={{ background: "rgba(10,5,25,0.68)" }} />

          {/* Inner content — padding here keeps the wave at true bottom */}
          <div className="relative z-10 container mx-auto px-4 py-24 sm:py-36 flex flex-col items-center gap-6 text-center">
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl text-white/90 drop-shadow-lg tracking-widest"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              Explore the Portal
            </motion.h2>
            <GlowingButton href="https://web3.jellyfc.com">
              Jelly Web3 Portal
            </GlowingButton>
          </div>

          {/* Wave flush at section bottom — fill matches features section */}
          <Wave fill="#120a28" />
        </section>

        {/* ══════════════════════════════════════════
            FEATURES + CHART
        ══════════════════════════════════════════ */}
        <section id="features" style={{ background: "#120a28" }}>
          <div className="container mx-auto px-4 pt-10 pb-16 sm:pb-24">

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2
                className="text-5xl sm:text-6xl tracking-widest"
                style={{ fontFamily: "var(--font-bebas)", color: "#c084fc" }}
              >
                Why JFC?
              </h2>
              <p className="text-gray-500 italic text-base mt-1">
                Built different. Built for the Jelly Gang.
              </p>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-6">

              {/* Feature cards */}
              <div className="flex-1 space-y-4">
                {FEATURES.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="rounded-2xl p-5 flex gap-4 items-start transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: "#1c1040",
                      borderLeft: "4px solid #7c3aed",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                    }}
                  >
                    <span className="text-3xl mt-0.5 flex-shrink-0">{f.icon}</span>
                    <div>
                      <h3 className="font-extrabold text-purple-300 text-base mb-1 leading-snug">
                        {f.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* DexScreener — explicit pixel height, no CSS class dependency */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 rounded-2xl overflow-hidden"
                style={{
                  border: "2px solid rgba(109,40,217,0.35)",
                  boxShadow: "0 8px 40px rgba(109,40,217,0.2)",
                }}
              >
                <div style={{ position: "relative", width: "100%", height: 520 }}>
                  <iframe
                    src={`https://www.geckoterminal.com/solana/tokens/${CONTRACT_ADDRESS}?embed=1&info=0&swaps=0&grayscale=0&light_chart=0`}
                    title="Jelly Fish Coin live chart"
                    allow="clipboard-write"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                  />
                </div>
              </motion.div>

            </div>
          </div>

          <Wave fill="#0d0818" />
        </section>

        {/* ══════════════════════════════════════════
            TEAM
        ══════════════════════════════════════════ */}
        <section id="team" style={{ background: "#0d0818" }}>
          <div className="container mx-auto px-4 py-16 sm:py-24">

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <h2
                className="text-5xl sm:text-6xl tracking-widest"
                style={{ fontFamily: "var(--font-bebas)", color: "#c084fc" }}
              >
                Meet the Team
              </h2>
              <p className="text-gray-500 italic mt-1">The Jelly Gang</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10 max-w-3xl mx-auto">
              {TEAM.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -2 : 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.06, rotate: 0 }}
                  className="polaroid cursor-pointer"
                >
                  <div className="aspect-square overflow-hidden rounded-sm mb-3" style={{ background: "#2d1b69" }}>
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={220}
                      height={220}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p
                    className="text-lg text-center leading-tight tracking-wider"
                    style={{ fontFamily: "var(--font-bebas)", color: "#c084fc" }}
                  >
                    {member.name}
                  </p>
                  <p className="text-gray-500 text-[11px] text-center font-bold uppercase tracking-widest mt-0.5">
                    {member.role}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Wave flush at bottom — no wrapper div, no margin */}
          <Wave fill="#070510" />
        </section>

      </main>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer style={{ background: "#070510" }}>
        <div className="container mx-auto px-4 py-12 flex flex-col sm:flex-row justify-between items-center gap-8">

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
              <Image
                src="/jelly-removebg-preview.png"
                alt=""
                width={30}
                height={30}
                className="opacity-60"
                aria-hidden="true"
              />
              <Bebas className="text-xl text-purple-400">Jelly Fish Coin</Bebas>
            </div>
            <a
              href="mailto:coinjellyfish@gmail.com"
              className="text-purple-400 hover:text-purple-200 text-sm transition-colors"
            >
              coinjellyfish@gmail.com
            </a>
            <p className="text-gray-700 text-xs mt-1.5">
              © 2026 Jelly Fish Coin. All rights reserved.
            </p>
          </div>

          <div className="flex gap-6">
            {[
              { Icon: FaYoutube, href: "https://www.youtube.com/@JellyFishCoin",  label: "YouTube"   },
              { Icon: FaDiscord, href: "https://discord.gg/XNFstnBRfY",           label: "Discord"   },
              { Icon: FaTwitter, href: "https://x.com/CoinJellyf54307",           label: "X/Twitter" },
            ].map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-purple-600 hover:text-purple-300 transition-colors"
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.85 }}
              >
                <Icon size={26} />
              </motion.a>
            ))}
          </div>

        </div>
      </footer>

    </div>
  )
}
