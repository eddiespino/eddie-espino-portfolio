"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion"

export function Projects() {
  const { t } = useLanguage()

  const projects = [
    {
      title: t.projects.items.speak.title,
      description: t.projects.items.speak.description,
      impact: t.projects.items.speak.impact,
      type: t.projects.items.speak.type,
      link: "https://beta.3speak.tv",
      secondaryLink: {
        url: "https://eddie.3speak.tv",
        label: "Encoder Node",
      },
      tags: ["Video Platform", "Infrastructure", "IPFS", "Web3"],
    },
    {
      title: t.projects.items.aliento.title,
      description: t.projects.items.aliento.description,
      impact: t.projects.items.aliento.impact,
      type: t.projects.items.aliento.type,
      link: "https://proyectoaliento.com/",
      tags: ["Web3", "Hive Blockchain", "Education", "Community"],
    },
    {
      title: t.projects.items.hivecreators.title,
      description: t.projects.items.hivecreators.description,
      impact: t.projects.items.hivecreators.impact,
      type: t.projects.items.hivecreators.type,
      link: "https://hivecreators.com",
      tags: ["Design", "Marketing", "Apps", "Hive Blockchain"],
    },
    {
      title: t.projects.items.mantequilla.title,
      description: t.projects.items.mantequilla.description,
      impact: t.projects.items.mantequilla.impact,
      type: t.projects.items.mantequilla.type,
      link: "https://www.mantequilla-soft.com/",
      tags: ["Open Source", "Hive Blockchain", "Tools", "Apps"],
    },
    {
      title: t.projects.items.feta.title,
      description: t.projects.items.feta.description,
      type: t.projects.items.feta.type,
      link: "https://bernardofeta.mx",
      tags: ["Portfolio", "Speaker", "Web Design"],
    },
    {
      title: t.projects.items.samostically.title,
      description: t.projects.items.samostically.description,
      type: t.projects.items.samostically.type,
      link: "https://samostically.com",
      tags: ["Portfolio", "Web Design", "Next.js"],
    },
  ]

  return (
    <section id="projects" className="container py-20 md:py-32">
      <div className="mx-auto max-w-6xl space-y-12">
        <FadeIn>
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.projects.title}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">{t.projects.subtitle}</p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <Card className="flex flex-col border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 h-full">
                <CardHeader className="pb-2">
                  <div className="space-y-2">
                    <CardTitle className="text-lg text-balance leading-tight">{project.title}</CardTitle>
                    <Badge variant="outline" className="text-xs w-fit">
                      {project.type}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-muted-foreground text-pretty line-clamp-4">{project.description}</p>

                  {project.impact && (
                    <p className="text-xs font-medium text-primary border-l-2 border-primary pl-3 leading-relaxed">
                      {project.impact}
                    </p>
                  )}

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <Button asChild size="sm" className="w-full">
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="gap-2">
                          {t.projects.visitProject || "Visit Project"}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                      {project.secondaryLink && (
                        <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                          <a
                            href={project.secondaryLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gap-2"
                          >
                            {project.secondaryLink.label}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn>
          <div className="text-center pt-4">
            <p className="text-muted-foreground text-sm">{t.projects.footer}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
