"use client"

import { useLanguage } from "@/contexts/language-context"
import { FadeIn } from "@/components/ui/motion"

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="container py-20 md:py-32">
      <div className="mx-auto max-w-3xl space-y-8">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">{t.about.title}</h2>
        </FadeIn>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
          <FadeIn delay={0.1}>
            <p>{t.about.p1}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p>{t.about.p2}</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p>{t.about.p3}</p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p>{t.about.p4}</p>
          </FadeIn>
        </div>

        <FadeIn delay={0.5}>
          <div className="pt-12 space-y-4">
            <h3 className="text-xl font-semibold text-center">{t.about.interview?.title || "Featured Interview"}</h3>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border/50">
              <iframe
                src="https://www.youtube.com/embed/tj5a_y5R0H4"
                title="Eddie Espino Interview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
