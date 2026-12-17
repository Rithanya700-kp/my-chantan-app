import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"

export function MiraWelcome() {
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion()
  const sequence = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
  const entrance = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } } }

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? "border-b border-border/70 bg-background/90 text-foreground backdrop-blur-md" : "on-media bg-transparent text-foreground"}`}>
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
          <a href="#top" className="font-display text-xl font-bold tracking-tight">mira<span className="text-primary">.</span></a>
          <div className="hidden items-center gap-7 text-sm md:flex">
            <a className="transition-opacity hover:opacity-70" href="#chat">Chat</a>
            <a className="transition-opacity hover:opacity-70" href="#helps">What Mira Helps With</a>
            <a className="transition-opacity hover:opacity-70" href="#how">How It Works</a>
            <a className="transition-opacity hover:opacity-70" href="#faqs">FAQs</a>
          </div>
          <a href="#chat" className="inline-flex items-center gap-2 rounded-sm border border-current px-4 py-2 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground">Start chatting <ArrowUpRight className="h-4 w-4" /></a>
        </nav>
      </header>

      <section id="top" className="on-media relative flex min-h-screen items-end overflow-hidden bg-muted pb-16 pt-28 md:pb-20">
        <SafeImage src="/assets/mira-hero.webp" alt="Softly layered translucent forms suggesting a welcoming space for ideas" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-black/10" aria-hidden="true" />
        <motion.div variants={sequence} initial={reduceMotion ? false : "hidden"} animate="show" className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-end gap-6 px-5 sm:px-8">
          <div className="col-span-12 max-w-3xl md:col-span-8">
            <motion.h1 variants={entrance} className="max-w-3xl text-[clamp(2.4rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-tight">Meet Mira. A helpful thought partner, whenever you need one.</motion.h1>
            <motion.p variants={entrance} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Ask a question, untangle an idea, or find the right words. Start with whatever is on your mind.</motion.p>
          </div>
          <div className="col-span-12 flex items-end justify-between gap-5 border-t border-border/50 pt-5 md:col-span-4 md:flex-col md:items-start md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <motion.div variants={entrance} className="flex items-baseline gap-3"><span className="font-display text-7xl font-bold leading-none md:text-8xl">1</span><span className="max-w-24 text-sm leading-snug text-muted-foreground">open conversation at a time</span></motion.div>
            <motion.a variants={entrance} href="#chat" className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-primary px-6 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Start chatting <ArrowDown className="h-4 w-4" /></motion.a>
          </div>
        </motion.div>
      </section>
    </>
  )
}