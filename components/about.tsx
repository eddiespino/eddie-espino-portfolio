"use client"

import { useLanguage } from "@/contexts/language-context"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion"

export function About() {
  const { t } = useLanguage()

  const chapters = [
    { number: "01", label: t.about.chapters.c1.label, text: t.about.chapters.c1.text },
    { number: "02", label: t.about.chapters.c2.label, text: t.about.chapters.c2.text },
    { number: "03", label: t.about.chapters.c3.label, text: t.about.chapters.c3.text },
    { number: "04", label: t.about.chapters.c4.label, text: t.about.chapters.c4.text },
  ]

  return (
    <section id="about" className="container py-20 md:py-32">
      <div className="mx-auto max-w-3xl space-y-12">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">{t.about.title}</h2>
        </FadeIn>

        <StaggerContainer className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-5 top-5 bottom-5 w-px bg-border" aria-hidden="true" />

          <div className="space-y-10">
            {chapters.map((chapter) => (
              <StaggerItem key={chapter.number}>
                <div className="relative flex gap-6">
                  {/* Step badge */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold tabular-nums">
                    {chapter.number}
                  </div>

                  {/* Content */}
                  <div className="pt-1.5 space-y-2 pb-2">
                    <h3 className="text-lg font-semibold leading-snug">{chapter.label}</h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{chapter.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        <FadeIn delay={0.5}>
          <div className="rounded-lg border border-primary/30 bg-primary/5 px-6 py-4">
            <p className="text-sm font-medium text-primary leading-relaxed">{t.about.now}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="pt-4 space-y-4">
            <h3 className="text-xl font-semibold text-center">{t.about.interview?.title}</h3>
            <p className="text-sm text-muted-foreground text-center text-pretty">{t.about.interview?.context}</p>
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
