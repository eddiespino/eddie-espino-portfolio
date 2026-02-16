"use client"

import { Button } from "@/components/ui/button"
import { Linkedin, Github, Twitter, Mail, MessageCircle, Video, FileText } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import Image from "next/image"

export function Social() {
  const { t } = useLanguage()

  const socialLinks = [
    {
      name: t.social.links.linkedin.name,
      href: "https://www.linkedin.com/in/eddiespino/",
      icon: Linkedin,
      description: t.social.links.linkedin.desc,
    },
    {
      name: t.social.links.github.name,
      href: "https://github.com/eddiespino",
      icon: Github,
      description: t.social.links.github.desc,
    },
    {
      name: t.social.links.twitter.name,
      href: "https://x.com/eddiespino",
      icon: Twitter,
      description: t.social.links.twitter.desc,
    },
    {
      name: t.social.links.speak.name,
      href: "https://new.3speak.tv/p/eddiespino",
      icon: Video,
      description: t.social.links.speak.desc,
    },
    {
      name: t.social.links.blog.name,
      href: "https://peakd.com/@eddiespino/posts",
      icon: FileText,
      description: t.social.links.blog.desc,
    },
    {
      name: t.social.links.telegram.name,
      href: "https://t.me/eddiespino",
      icon: MessageCircle,
      description: t.social.links.telegram.desc,
    },
    {
      name: t.social.links.discord.name,
      href: "https://discord.com/users/275352851293667328",
      icon: MessageCircle,
      description: t.social.links.discord.desc,
    },
    {
      name: t.social.links.email.name,
      href: "mailto:hello@eddiespino.com",
      icon: Mail,
      description: t.social.links.email.desc,
    },
  ]

  return (
    <section id="social" className="container py-20 md:py-32">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.social.title}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">{t.social.subtitle}</p>
        </div>

        <div className="flex justify-center">
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-border/50 shadow-lg">
            <Image
              src="/images/profile.jpg"
              alt="Eddie Espino"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 192px, 224px"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <Button
                key={link.name}
                variant="outline"
                className="h-auto flex-col items-start gap-2 p-4 hover:border-primary/50 transition-colors bg-transparent"
                asChild
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="w-full">
                  <div className="flex items-center gap-3 w-full">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{link.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground text-left w-full">{link.description}</span>
                </a>
              </Button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
