import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Download, Mail, Linkedin } from "lucide-react"

export const metadata: Metadata = {
  title: "Resume - Eduardo Espino | Technical Project Manager",
  description:
    "Full resume and work history of Eduardo Espino - Technical Project Manager with 7+ years in platform operations, infrastructure management, and remote team leadership. Available for hire.",
  keywords: [
    "Eduardo Espino resume",
    "Technical Project Manager CV",
    "hire technical pm",
    "remote project manager available",
  ],
}

export default function ResumePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        {/* Header Section */}
        <section className="mb-12 pb-8 border-b">
          <h1 className="text-4xl font-bold mb-3">Resume</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Technical Project Manager | Platform Operations | Infrastructure & DevOps
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="/Eduardo_Espino_Resume.pdf" download>
                <Download />
                Download PDF Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="mailto:e.espinodeeke@gmail.com">
                <Mail />
                Contact Me
              </a>
            </Button>
          </div>
        </section>

        {/* Professional Summary Section */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
          <p className="text-base leading-relaxed mb-4">
            Technical Project Manager with 7+ years of hands-on experience in platform operations,
            infrastructure management, and distributed team leadership. Proven track record of
            reducing infrastructure costs by 72%, maintaining 99.9% uptime for video streaming
            platforms, and leading cross-functional teams in high-pressure environments.
          </p>
          <p className="text-base leading-relaxed mb-4">
            Currently seeking full-time remote opportunities ($3K-5K/month range) where
            infrastructure ownership, operational excellence, and learning agility are valued.
          </p>
          <div className="bg-primary/5 border-l-4 border-primary p-4 rounded">
            <p className="text-base font-medium">
              🇪🇺 EU Citizen (Germany) — Eligible for immediate employment across Europe |
              Available for relocation
            </p>
          </div>
        </section>

        {/* Key Achievements Section */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-4">Key Achievements</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Reduced infrastructure costs 72% ($1,800 → $500/month) through CDN redesign and
                vendor consolidation
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Executed 5+ zero-downtime infrastructure migrations across production video
                streaming platform
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Independently rescued failing platform when dev team departed—learned server
                operations on the fly
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Onboarded 1,000+ users through designed curriculum and step-by-step workflows
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Grew community from 0 to 7,000+ subscribers with retention-focused processes
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary mt-1.5">•</span>
              <span className="text-base leading-relaxed">
                Managed operational budgets, vendor contracts, and payment systems with zero trust
                violations
              </span>
            </li>
          </ul>
        </section>

        {/* Core Technical Skills Section */}
        <section className="mb-12 pb-8 border-b">
          <h2 className="text-2xl font-bold mb-6">Core Technical Skills</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Column 1 */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Infrastructure & DevOps</h3>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Linux server administration</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Nginx, Cloudflare</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">CDN architecture (BunnyCDN)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Object storage (S3, IPFS)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">HLS/DASH video encoding</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Infrastructure cost optimization</span>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Operations & PM</h3>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Release coordination</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">QA frameworks</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Incident response & post-mortems</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Vendor management</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Budget oversight</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-base">Technical documentation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Work Together?</h2>
          <p className="text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'm available for full-time remote positions and open to discussing contract
            opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <a href="mailto:e.espinodeeke@gmail.com">
                <Mail />
                Email Me
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://linkedin.com/in/eddiespino"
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
