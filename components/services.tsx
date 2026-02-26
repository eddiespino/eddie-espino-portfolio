"use client"

import { Users, Server, Lightbulb, Palette, Calendar } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

const serviceIcons = {
  pm: Users,
  ops: Server,
  consulting: Lightbulb,
  design: Palette,
}

export function Services() {
  const { t } = useLanguage()

  const services = [
    { key: "pm", icon: serviceIcons.pm },
    { key: "ops", icon: serviceIcons.ops },
    { key: "consulting", icon: serviceIcons.consulting },
    { key: "design", icon: serviceIcons.design },
  ]

  return (
    <section id="services" className="container py-20 md:py-32">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">{t.services.title}</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto text-pretty">{t.services.subtitle}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map(({ key, icon: Icon }) => {
            const service = t.services.items[key as keyof typeof t.services.items]
            return (
              <Card key={key} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-base mt-3">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>

        {/* Calendly CTA Section */}
        <div className="mt-16 rounded-lg border bg-muted/30 p-8 text-center space-y-6">
          <div className="space-y-3">
            <div className="flex justify-center">
              <Calendar className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-balance">{t.services.cta.title}</h3>
            <p className="text-muted-foreground max-w-xl mx-auto">{t.services.cta.description}</p>
          </div>
          <Button size="lg" asChild className="text-base">
            <a href="https://calendly.com/eddiespino/30min" target="_blank" rel="noopener noreferrer">
              {t.services.cta.button}
            </a>
          </Button>

          <p className="text-sm text-muted-foreground">
            {t.services.cta.softCtaPrefix}{" "}
            <a
              href="https://www.linkedin.com/in/eddiespino/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>{" "}
            {t.services.cta.softCtaOr}{" "}
            <a
              href="https://t.me/eddiespino"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Telegram
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
