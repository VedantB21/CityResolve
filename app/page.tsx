import Link from "next/link"
import {
  Shield,
  Zap,
  BarChart3,
  MapPin,
  Clock,
  Users,
  ArrowRight,
  Brain,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Brain,
    title: "Smart Priority Engine",
    description:
      "AI-powered complaint prioritization using severity keywords, location sensitivity, duplicate count, and time pending.",
  },
  {
    icon: Shield,
    title: "Duplicate & Fake Detection",
    description:
      "Detects similar complaints via text similarity, merges duplicates, and reduces spam with citizen trust scoring.",
  },
  {
    icon: Clock,
    title: "SLA Timer & Violations",
    description:
      "Real-time SLA countdown for every complaint with automatic violation alerts for overdue issues.",
  },
  {
    icon: Users,
    title: "Citizen Trust Score",
    description:
      "Dynamic trust scoring for citizens. Genuine complaints increase trust, while spam reduces credibility.",
  },
  {
    icon: BarChart3,
    title: "Department Analytics",
    description:
      "Track per-department performance with resolution time, SLA compliance, and complaint volume metrics.",
  },
  {
    icon: MapPin,
    title: "Complaint Heatmap",
    description:
      "Visual heatmap showing complaint density across the city, highlighting high-priority zones.",
  },
]

const stats = [
  { value: "12K+", label: "Complaints Resolved" },
  { value: "98%", label: "SLA Compliance" },
  { value: "4.2h", label: "Avg Resolution Time" },
  { value: "5", label: "Departments Connected" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">
              CityResolve
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="/track"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Track Complaint
            </Link>
            <Link href="/report">
              <Button size="sm" variant="outline">
                Report Issue
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="sm">Admin Dashboard</Button>
            </Link>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Link href="/report">
              <Button size="sm" variant="outline">
                Report
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="sm">Admin</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(211_100%_50%/0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              AI-Powered Smart Governance
            </div>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Resolve Urban Issues{" "}
              <span className="text-primary">Faster & Smarter</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              An intelligent grievance management platform that helps cities
              prioritize the right problems, ensure accountability, and deliver
              transparent, data-driven governance.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/report">
                <Button size="lg" className="gap-2">
                  Report an Issue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/admin">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  Open Admin Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center">
              <div className="text-3xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              Everything you need for smart city governance
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Built with explainable AI and rule-based logic. No black boxes,
              just transparent, data-driven decisions.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="border-t border-border bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              From complaint submission to resolution, every step is tracked and
              transparent.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Report",
                description: "Citizens submit complaints with category, description, and location.",
                icon: MapPin,
              },
              {
                step: "02",
                title: "Analyze",
                description: "AI engine classifies, prioritizes, and detects duplicates automatically.",
                icon: Brain,
              },
              {
                step: "03",
                title: "Assign",
                description: "Smart auto-assignment routes issues to the right department instantly.",
                icon: Zap,
              },
              {
                step: "04",
                title: "Track",
                description: "Real-time tracking with SLA timers, status updates, and citizen notifications.",
                icon: Search,
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(0_0%_100%/0.1),transparent_70%)]" />
            <div className="relative">
              <h2 className="text-balance text-3xl font-bold md:text-4xl">
                Ready to transform urban governance?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80">
                Start reporting issues today and help your city become smarter,
                faster, and more responsive.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/report">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  >
                    Report an Issue
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/track">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  >
                    Track Complaint
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">CityResolve</span>
          </div>
          <p>Smart Urban Grievance & Service Response System (PS-8)</p>
          <div className="flex gap-4">
            <Link
              href="/report"
              className="transition-colors hover:text-foreground"
            >
              Report
            </Link>
            <Link
              href="/admin"
              className="transition-colors hover:text-foreground"
            >
              Admin
            </Link>
            <Link
              href="/track"
              className="transition-colors hover:text-foreground"
            >
              Track
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
