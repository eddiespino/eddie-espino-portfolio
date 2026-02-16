"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import Image from "next/image"
import { motion } from "framer-motion"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="container px-4 flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-8 py-20 md:flex-row md:gap-16"
    >
      <motion.div
        className="flex-1 flex items-center justify-center order-first md:order-last"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
          <Image
            src="/images/profile.jpg"
            alt="Eddie Espino - Technical Project Manager"
            fill
            className="rounded-2xl object-cover shadow-2xl"
            priority
            sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-border" />
        </div>
      </motion.div>

      <motion.div
        className="flex-1 space-y-6 text-center md:text-left"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        <div className="space-y-4">
          <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            🟢 Available for Remote Opportunities
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            {t.hero.greeting} <span className="text-primary">Eddie Espino</span>.
          </h1>
          <p className="text-xl text-muted-foreground sm:text-2xl md:text-3xl text-balance">{t.hero.subtitle}</p>
        </div>

        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg max-w-2xl text-pretty">
          {t.hero.description}
        </p>

        <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mt-2">
          🇪🇺 EU Citizen - No Visa Required
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 justify-center md:justify-start">
          <Button size="lg" asChild>
            <a href="/resume">
              View Resume <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="/#social">{t.hero.connectBtn}</a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
