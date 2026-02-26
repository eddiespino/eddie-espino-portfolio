"use client"

import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function Footer() {
  const { t } = useLanguage()

  const footerLinks = [
    { label: t.nav.home, href: "/#home" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.skills, href: "/#skills" },
    { label: t.nav.projects, href: "/#projects" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.social, href: "/#social" },
  ]

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <nav className="flex gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-sm text-muted-foreground">{t.footer.tagline}</p>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Eddie Espino. {t.footer.rights}</p>

          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <a href="/#home" aria-label={t.footer.backToTop}>
              <ArrowUp className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
