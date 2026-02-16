"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion"

export function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: t.skills.categories.pm.title,
      skills: t.skills.categories.pm.skills,
    },
    {
      title: t.skills.categories.ops.title,
      skills: t.skills.categories.ops.skills,
    },
    {
      title: t.skills.categories.leadership.title,
      skills: t.skills.categories.leadership.skills,
    },
    {
      title: t.skills.categories.additional.title,
      skills: t.skills.categories.additional.skills,
    },
  ]

  return (
    <section id="skills" className="container py-20 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-5xl space-y-12">
        <FadeIn>
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.skills.title}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">{t.skills.subtitle}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="pt-6">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-muted-foreground leading-relaxed mb-4">{t.skills.journey.p1}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{t.skills.journey.p2}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{t.skills.journey.p3}</p>
                <p className="text-muted-foreground leading-relaxed">{t.skills.journey.p4}</p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <StaggerContainer className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <Card className="border-border/50 h-full">
                <CardHeader>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm leading-relaxed">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
