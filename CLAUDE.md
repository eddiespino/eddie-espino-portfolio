# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install --legacy-peer-deps  # Install dependencies (required flag due to peer dep conflicts)
npm run dev                     # Start development server
npm run build                   # Production build
npm run lint                    # Run ESLint
npm run start                   # Start production server
```

No test framework is configured — this is a content-focused portfolio site.

## Architecture

**Next.js 16 App Router** portfolio for Eduardo "Eddie" Espino (Technical Project Manager). Bilingual (EN/ES), deployed on Vercel, originally scaffolded via v0.app.

### Key Patterns

**Bilingual i18n**: All user-facing text is driven by `lib/translations.ts`. Components consume translations via the `useLanguage()` hook from `contexts/language-context.tsx` (client-side React Context). When adding new text, add keys to both `en` and `es` objects in `translations.ts`.

**Component architecture**:
- `app/page.tsx` — home page, composes all section components in order
- `app/resume/page.tsx` — standalone resume page
- `components/` — feature components (hero, about, skills, projects, services, social, header, footer)
- `components/ui/` — shadcn/ui primitives (button, card, badge) plus `motion.tsx` (reusable Framer Motion wrappers: `FadeIn`, `StaggerContainer`, `StaggerItem`)
- Server Components by default; add `"use client"` only when using hooks/browser APIs

**Styling**: TailwindCSS v4 via PostCSS. Dark navy theme (`#0a0f1e`) with teal/cyan accents. Colors defined as OKLch variables in `app/globals.css`. Use `cn()` from `lib/utils.ts` (clsx + tailwind-merge) for conditional class merging.

**shadcn/ui config** (`components.json`): style `new-york`, base color `neutral`. Add new shadcn components with `npx shadcn@latest add <component>`.

**Images**: Stored in `/public/images/`. `next.config.mjs` sets `unoptimized: true` for images; Sharp is used as the image processor.

**SEO**: Metadata defined in `app/layout.tsx`. Schema.org structured data via `components/structured-data.tsx`. Sitemap at `public/sitemap.xml`.

### TypeScript

Strict mode enabled. Path alias `@/` maps to the project root. All files use `.tsx` extension.
