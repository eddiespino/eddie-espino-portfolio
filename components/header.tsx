"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-toggle"

const navItems = [
  { key: "home", href: "/#home" },
  { key: "about", href: "/#about" },
  { key: "skills", href: "/#skills" },
  { key: "projects", href: "/#projects" },
  { key: "services", href: "/#services" },
  { key: "social", href: "/#social" },
  { key: "resume", href: "/resume" },
]

export function Header() {
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    navItems.forEach(({ href }) => {
      // Only observe hash-based navigation items (section links), not full page routes
      if (href.startsWith('/#')) {
        const hash = href.substring(1) // Remove the leading '/'
        const element = document.querySelector(hash)
        if (element) observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between">
        <a href="/#home" className="text-lg font-semibold font-serif italic tracking-wide">
          Eddie Espino
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map(({ key, href }) => {
            const isHashLink = href.startsWith('/#')
            const isActive = isHashLink && activeSection === href.slice(2) // Remove '/#'

            return (
              <a
                key={href}
                href={href}
                className={`text-sm transition-colors hover:text-primary ${
                  isActive ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                {t.nav[key as keyof typeof t.nav]}
              </a>
            )
          })}
          <LanguageToggle />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border/40 bg-background/95 backdrop-blur">
          <div className="container py-4 flex flex-col gap-4">
            {navItems.map(({ key, href }) => {
              const isHashLink = href.startsWith('/#')
              const isActive = isHashLink && activeSection === href.slice(2) // Remove '/#'

              return (
                <a
                  key={href}
                  href={href}
                  onClick={handleNavClick}
                  className={`text-base transition-colors hover:text-primary py-2 ${
                    isActive ? "text-primary font-medium" : "text-muted-foreground"
                  }`}
                >
                  {t.nav[key as keyof typeof t.nav]}
                </a>
              )
            })}
            <div className="pt-2 border-t border-border/40">
              <LanguageToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
