import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Download, Mail, Linkedin, ExternalLink } from "lucide-react"

export const metadata: Metadata = {
  title: "Resume — Eddie Espino | Technical Project Manager & Co-Founder",
  description:
    "Resume of Eddie Espino — Technical Project Manager and Co-Founder with 5+ years rescuing, building, and scaling platforms. Expertise in video streaming, DevOps, open-source, and Web3. Available for remote roles.",
  keywords: [
    "Eduardo Espino resume",
    "Eddie Espino CV",
    "Technical Project Manager resume",
    "Platform Operations resume",
    "remote project manager available",
  ],
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="text-primary mt-1.5 shrink-0">•</span>
      <span className="text-base leading-relaxed">{children}</span>
    </li>
  )
}

function TechLine({ stack }: { stack: string }) {
  return (
    <p className="text-sm text-muted-foreground mb-3">
      <span className="font-medium text-foreground/70">Stack:</span> {stack}
    </p>
  )
}

export default function ResumePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">

        {/* Header */}
        <section className="mb-12 pb-8 border-b">
          <h1 className="text-4xl font-bold mb-1">Eddie Espino</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Technical Project Manager & Co-Founder | Platform Operations | Infrastructure & DevOps
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="/Eduardo_Espino_Resume.pdf" download>
                <Download />
                Download PDF Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="mailto:hello@eddiespino.com">
                <Mail />
                Contact Me
              </a>
            </Button>
          </div>
        </section>

        {/* Language note */}
        <p className="text-xs text-muted-foreground -mt-8 mb-4">
          This page is available in English only.
        </p>

        {/* Professional Summary */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
          <ul className="space-y-3">
            <Bullet>
              5+ years building, rescuing, and scaling platforms — from community initiatives to
              high-availability video streaming infrastructure serving thousands of daily active users.
            </Bullet>
            <Bullet>
              Self-taught technical leader who thrives in ambiguity. When the entire dev team
              departed, I maintained production infrastructure solo for 18 months, learning MongoDB,
              Linux server administration, SSL, CDN configuration, Nginx, and Cloudflare on the job.
            </Bullet>
            <Bullet>
              Reduced platform infrastructure costs by 66-72% ($1,800 → $500/month) while scaling
              video encoding from 1 node to 10+ distributed encoders processing 400+ videos weekly.
            </Bullet>
            <Bullet>
              Co-founded Mantequilla-Soft, an open-source software company, growing it from zero to
              55+ repositories and a 7-person distributed engineering team across multiple time zones.
            </Bullet>
            <Bullet>
              Bridges engineering execution and stakeholder communication — comfortable owning
              architecture decisions, release coordination, incident response, and team leadership
              simultaneously.
            </Bullet>
          </ul>
        </section>

        {/* Key Achievements */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-4">Key Achievements</h2>
          <ul className="space-y-3">
            <Bullet>
              Reduced infrastructure costs 66-72% ($1,800 → $500/month) through CDN redesign and
              vendor consolidation
            </Bullet>
            <Bullet>
              Executed 5+ zero-downtime production infrastructure migrations on a live video
              streaming platform
            </Bullet>
            <Bullet>
              Sole technical operator for 18 months post-team departure — zero extended outages
            </Bullet>
            <Bullet>
              Scaled video encoding from 1 centralized node to 10+ distributed encoders processing
              400+ videos weekly
            </Bullet>
            <Bullet>
              Onboarded 1,000+ content creators through designed curriculum and step-by-step
              workflows
            </Bullet>
            <Bullet>
              Grew community from 0 to 7,000+ subscribers with retention-focused engagement
              processes
            </Bullet>
          </ul>
        </section>

        {/* Work Experience */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-8">Work Experience</h2>

          {/* Mantequilla Soft */}
          <div className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
              <h3 className="text-xl font-semibold">Co-Founder & Technical Lead</h3>
              <span className="text-sm text-muted-foreground shrink-0">Nov 2025 – Present</span>
            </div>
            <p className="text-base font-medium text-primary mb-2">Mantequilla-Soft · Remote</p>
            <TechLine stack="GitHub, Linux, Hetzner, Contabo, Nginx, Node.js, Discord" />
            <ul className="space-y-2">
              <Bullet>
                Co-founded open-source software company consolidating infrastructure for 3 platforms
                across 55+ repositories
              </Bullet>
              <Bullet>
                Leading a distributed team of 7 developers across multiple time zones, coordinating
                architecture decisions, releases, and incident response
              </Bullet>
              <Bullet>
                Maintaining platform infrastructure serving 500+ daily active users across 3Speak
                and Snapie
              </Bullet>
              <Bullet>
                Developing infrastructure-as-a-service offerings for third-party platform integration
              </Bullet>
            </ul>
          </div>

          {/* 3Speak */}
          <div className="mb-10">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
              <h3 className="text-xl font-semibold">Technical Project Manager</h3>
              <span className="text-sm text-muted-foreground shrink-0">Jan 2021 – Oct 2025</span>
            </div>
            <p className="text-base font-medium text-primary mb-2">
              3Speak (Video Streaming Platform) · Remote
            </p>
            <TechLine stack="Linux, Nginx, Cloudflare, BunnyCDN, Wasabi S3, IPFS, HLS/DASH, GitHub, Google Workspace" />
            <ul className="space-y-2">
              <Bullet>
                Assumed full server operations independently after the core development team's
                departure, maintaining platform uptime for 18 months with zero extended outages
              </Bullet>
              <Bullet>
                Redesigned CDN and storage architecture using Cloudflare, BunnyCDN, and Wasabi S3,
                reducing monthly infrastructure costs by 66-72% ($1,800 → $500)
              </Bullet>
              <Bullet>
                Executed 5+ production infrastructure migrations with zero critical service
                interruptions
              </Bullet>
              <Bullet>
                Scaled video encoding from 1 centralized node to 10+ distributed nodes processing
                400+ videos weekly
              </Bullet>
              <Bullet>
                Managed end-to-end QA for video hosting, encoding pipelines, payment systems, and
                community features across a fully remote team
              </Bullet>
            </ul>
          </div>

          {/* Proyecto Aliento */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
              <h3 className="text-xl font-semibold">Founder & Project Lead</h3>
              <span className="text-sm text-muted-foreground shrink-0">Apr 2020 – Present</span>
            </div>
            <p className="text-base font-medium text-primary mb-2">
              Proyecto Aliento (Creator Education Initiative) · Remote
            </p>
            <TechLine stack="WordPress, GitHub, Google Workspace, Discord" />
            <ul className="space-y-2">
              <Bullet>
                Designed onboarding curriculum and documentation from scratch, training 1,000+
                content creators across Latin America
              </Bullet>
              <Bullet>
                Grew community to 7,000+ subscribers with a focus on long-term engagement and
                retention
              </Bullet>
              <Bullet>
                Managed a volunteer team across content creation, education, and community support
              </Bullet>
              <Bullet>
                Designed incentive systems that measurably reduced early-stage creator drop-off
              </Bullet>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-8">Selected Projects</h2>

          <div className="space-y-8">
            {/* 3Speak Encoding Monitor */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-lg font-semibold">3Speak Encoding Monitor</h3>
                <span className="text-sm text-muted-foreground shrink-0">Nov 2025 – Present</span>
              </div>
              <TechLine stack="Node.js, JavaScript, HTML/CSS" />
              <ul className="space-y-2 mb-3">
                <Bullet>
                  Real-time monitoring dashboard for a distributed video encoding infrastructure,
                  tracking job progress and status across 10+ nodes
                </Bullet>
                <Bullet>
                  Analytics page with encoding volume metrics per node across 7, 30, and 90-day
                  periods for operational visibility
                </Bullet>
              </ul>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://monitor.3speak.tv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline underline-offset-4"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> monitor.3speak.tv
                </a>
                <a
                  href="https://github.com/Mantequilla-Soft/monitor-3speak-tv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>

            {/* Snapie */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-lg font-semibold">Snapie.io</h3>
                <span className="text-sm text-muted-foreground shrink-0">Oct 2025 – Present</span>
              </div>
              <TechLine stack="Node.js, JavaScript, HTML/CSS" />
              <ul className="space-y-2 mb-3">
                <Bullet>
                  Full-stack community frontend for short-form content and video sharing with
                  blockchain token rewards for user engagement
                </Bullet>
                <Bullet>
                  Serves active daily users with content posting, social interaction features, and
                  token-based incentive mechanics
                </Bullet>
              </ul>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://www.snapie.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline underline-offset-4"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> snapie.io
                </a>
                <a
                  href="https://github.com/Mantequilla-Soft/snapie-io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>

            {/* Aliento Witness Dashboard */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-lg font-semibold">Aliento Witness Dashboard</h3>
                <span className="text-sm text-muted-foreground shrink-0">Apr 2025 – Present</span>
              </div>
              <TechLine stack="React, JavaScript" />
              <ul className="space-y-2 mb-3">
                <Bullet>
                  Data visualization dashboard displaying real-time blockchain validator rankings,
                  voting statistics, and performance metrics
                </Bullet>
                <Bullet>
                  Integrated Hive Keychain for secure on-chain voting transactions directly from
                  the dashboard
                </Bullet>
              </ul>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://witness.aliento.blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline underline-offset-4"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> witness.aliento.blog
                </a>
                <a
                  href="https://github.com/Mantequilla-Soft/witness-aliento-blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            <div>
              <h3 className="text-base font-semibold mb-2">Languages</h3>
              <p className="text-base text-muted-foreground">Python, JavaScript, Bash/Shell scripting</p>
            </div>
            <div>
              <h3 className="text-base font-semibold mb-2">Frameworks & Libraries</h3>
              <p className="text-base text-muted-foreground">Node.js, React, WordPress</p>
            </div>
            <div>
              <h3 className="text-base font-semibold mb-2">Infrastructure & Tools</h3>
              <p className="text-base text-muted-foreground">
                Linux, Nginx, Cloudflare, BunnyCDN, Wasabi S3, IPFS, Hetzner, Contabo, GitHub,
                Google Workspace, Discord
              </p>
            </div>
            <div>
              <h3 className="text-base font-semibold mb-2">Methodologies</h3>
              <p className="text-base text-muted-foreground">
                Agile, Remote-first async workflows, Incident response & post-mortems, Release
                management
              </p>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-base font-semibold mb-2">Certifications</h3>
              <p className="text-base text-muted-foreground">
                Google Project Management Certificate — Coursera (Foundations, Initiation, Planning,
                Agile)
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Ready to Work Together?</h2>
          <p className="text-base text-muted-foreground mb-1">
            Available for full-time remote positions ($2K–$3.5K/month USD).
          </p>
          <p className="text-base text-muted-foreground mb-6">
            Open to platform operations, technical PM, and infrastructure roles.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <a href="mailto:hello@eddiespino.com">
                <Mail />
                Email Me
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://www.linkedin.com/in/eddiespino/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin />
                Connect on LinkedIn
              </a>
            </Button>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
