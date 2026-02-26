"use client"

import { useLanguage } from "@/contexts/language-context"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion"

export function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="container py-20 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-4xl space-y-12">
        <FadeIn>
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.skills.title}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">{t.skills.subtitle}</p>
          </div>
        </FadeIn>

        <StaggerContainer className="space-y-3">
          {t.skills.groups.map((group) => (
            <StaggerItem key={group.area}>
              <div className="grid grid-cols-1 sm:grid-cols-[2fr_3fr] rounded-lg border border-border/50 overflow-hidden">
                <div className="px-6 py-5 bg-muted/40">
                  <p className="font-semibold text-foreground leading-snug">{group.area}</p>
                </div>
                <div className="px-6 py-5 border-t border-border/50 sm:border-t-0 sm:border-l sm:border-border/50">
                  <p className="text-muted-foreground text-sm leading-relaxed">{group.proof}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
