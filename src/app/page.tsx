import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  FileBarChart,
  FileDown,
  FolderLock,
  GanttChart,
  Gauge,
  KanbanSquare,
  MessageSquareWarning,
  Plus,
  Wallet,
} from "lucide-react";
import { BackToTop } from "@/components/landing/back-to-top";
import { CountUp } from "@/components/landing/count-up";
import { LivePreview } from "@/components/landing/live-preview";
import { ReportPanel } from "@/components/landing/report-panel";
import { Reveal } from "@/components/landing/reveal";
import { RoleTabs } from "@/components/landing/role-tabs";
import { NAV } from "@/components/landing/nav";
import { SiteHeader, Wordmark } from "@/components/landing/site-header";

export const metadata: Metadata = {
  title: { absolute: "ProjectPulse · Every project, every role, one place" },
  description:
    "ProjectPulse brings tasks, milestones, budgets, documents and team updates together and scores each project's health, so you see what is slipping before it is late.",
};

// The public home page. Signed-in visitors never see it: the proxy sends them to /dashboard.
// Section ids are the header's and footer's link targets.
export default function LandingPage() {
  return (
    <div className="relative min-h-dvh bg-ink text-paper selection:bg-electric/25 selection:text-paper [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-electric [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-electric">
      <SiteHeader />
      <main>
        <div className="relative isolate overflow-hidden border-b border-paper/[0.07] bg-[#090b10]">
          <PortfolioSignalBackdrop />
          <Hero />
          <StackRow />
        </div>
        <Product />
        <HowItWorks />
        <Roles />
        <Reports />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

/* ───────────────────────────── Shared bits ───────────────────────────── */

function PortfolioSignalBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px] overflow-hidden" aria-hidden>
      <div className="anim-drift absolute -right-32 -top-40 size-[520px] rounded-full bg-electric/[0.13] blur-[150px]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#090b10_100%)]" />
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-0 h-full w-full opacity-70 [mask-image:linear-gradient(90deg,transparent_0%,transparent_72%,#000_88%,#000_100%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,transparent_30%,#000_56%,#000_100%)]"
      >
        <defs>
          <pattern id="signal-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0V72" fill="none" stroke="white" strokeOpacity=".055" />
          </pattern>
          <linearGradient id="signal-line" x1="120" y1="700" x2="1300" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4d8dff" stopOpacity=".02" />
            <stop offset=".48" stopColor="#4d8dff" stopOpacity=".55" />
            <stop offset="1" stopColor="#7eb0ff" stopOpacity=".04" />
          </linearGradient>
          <radialGradient id="signal-node">
            <stop stopColor="#a9caff" />
            <stop offset="1" stopColor="#4d8dff" stopOpacity="0" />
          </radialGradient>
          <filter id="signal-glow">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <rect width="1440" height="820" fill="url(#signal-grid)" />
        <g fill="none" filter="url(#signal-glow)" stroke="#4d8dff" strokeOpacity=".22" strokeWidth="8">
          <path d="M-20 590C170 535 228 345 410 365S650 565 815 458 1076 280 1460 365" />
          <path d="M96 760C255 660 330 615 482 640S733 755 898 620 1100 450 1400 478" />
          <path d="M190 180C360 258 505 185 645 245S850 365 1035 272 1260 150 1460 196" />
        </g>
        <g className="anim-draw" fill="none" stroke="url(#signal-line)" strokeWidth="1.5">
          <path
            pathLength={320}
            d="M-20 590C170 535 228 345 410 365S650 565 815 458 1076 280 1460 365"
          />
          <path
            pathLength={320}
            d="M96 760C255 660 330 615 482 640S733 755 898 620 1100 450 1400 478"
          />
          <path
            pathLength={320}
            d="M190 180C360 258 505 185 645 245S850 365 1035 272 1260 150 1460 196"
          />
        </g>
        <g fill="url(#signal-node)" opacity=".9">
          <circle className="anim-twinkle" cx="410" cy="365" r="32" />
          <circle className="anim-twinkle" cx="815" cy="458" r="38" />
          <circle className="anim-twinkle" cx="1035" cy="272" r="30" />
          <circle className="anim-twinkle" cx="898" cy="620" r="34" />
        </g>
        <g fill="none" stroke="#85b5ff" strokeOpacity=".65" strokeWidth="1.5">
          <circle cx="410" cy="365" r="10" />
          <circle cx="815" cy="458" r="12" />
          <circle cx="1035" cy="272" r="9" />
          <circle cx="898" cy="620" r="11" />
        </g>
        <g fill="#c2d8ff">
          <circle cx="410" cy="365" r="3" />
          <circle cx="815" cy="458" r="3.5" />
          <circle cx="1035" cy="272" r="2.5" />
          <circle cx="898" cy="620" r="3" />
        </g>
      </svg>
    </div>
  );
}

/** A small mono label above a section heading. */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-electric">
      <span className="h-px w-6 bg-electric/60" aria-hidden />
      {children}
    </p>
  );
}

const heading = "text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.05em]";
const primaryButton =
  "group inline-flex h-12 items-center gap-2 rounded-[10px] bg-electric-deep px-5 text-lg font-semibold text-on-color transition-[filter,transform] hover:brightness-110 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-ink";
const ghostButton =
  "inline-flex h-12 items-center gap-2 rounded-[10px] border border-paper/12 bg-paper/[0.04] px-5 text-lg font-semibold text-paper transition-colors hover:bg-paper/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-4 pb-16 pt-32 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:pb-24 lg:pt-40"
    >
      <div className="relative z-10 max-w-[600px]">
        <Reveal>
          <Eyebrow>Project intelligence for focused teams</Eyebrow>
          <h1 id="hero-title" className="mt-7 text-[clamp(2.8rem,5.4vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
            See which projects
            <span className="block">are <span className="text-electric">slipping</span></span>
            <span className="block text-paper/45">before they&apos;re late.</span>
          </h1>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-paper/65 sm:text-lg">
            Tasks, milestones, budgets, documents and team updates in one place. ProjectPulse scores each
            project&apos;s health from the signals that matter, so managers act early and members stay focused.
          </p>
        </Reveal>
        <Reveal delay={160} className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/register" className={primaryButton}>
            Get started free
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
          <a href="#demo" className={ghostButton}>
            Explore the live preview
          </a>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 grid max-w-[510px] grid-cols-3 gap-3 border-t border-paper/10 pt-5">
            {[
              ["3", "clear team roles"],
              ["6", "health signals"],
              ["1", "shared project view"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-mono text-2xl font-medium tracking-tight text-paper sm:text-3xl">{value}</p>
                <p className="mt-1 text-[11px] leading-snug text-paper/45 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={140} className="relative mx-auto w-full max-w-[760px] lg:max-w-none">
        <div className="anim-drift pointer-events-none absolute -inset-8 rounded-[36px] bg-electric/[0.09] blur-[80px]" aria-hidden />
        <div className="relative rounded-[26px] border border-paper/[0.14] bg-gradient-to-br from-paper/[0.09] via-paper/[0.025] to-electric/[0.08] p-1.5 shadow-[0_44px_120px_-54px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-2">
          <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-paper/45 sm:text-[11px]">
              Workspace preview
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric/[0.08] px-2.5 py-1 font-mono text-[10px] text-electric">
              <span className="size-1.5 rounded-full bg-electric" aria-hidden />
              Health signals
            </span>
          </div>
          <LivePreview />
        </div>
      </Reveal>
    </section>
  );
}

const STACK = ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Vercel"];

function StackRow() {
  return (
    <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-14 sm:px-6 lg:pb-16">
      <div className="flex flex-col gap-4 border-t border-paper/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-paper/40">Built for real project work</p>
        <ul className="flex flex-wrap gap-2">
          {STACK.map((label) => (
            <li key={label} className="rounded-full border border-paper/[0.09] bg-paper/[0.025] px-3 py-1.5 text-xs text-paper/55 backdrop-blur-sm">
              {label}
            </li>
          ))}
          </ul>
      </div>
    </div>
  );
}

/* ───────────────────────────── Product bento ───────────────────────────── */

const tile =
  "group/tile relative overflow-hidden rounded-[20px] border border-paper/[0.1] bg-gradient-to-br from-paper/[0.065] via-paper/[0.025] to-electric/[0.035] p-6 shadow-[0_20px_70px_-48px_rgb(0_0_0/0.9)] backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-electric/30 hover:shadow-[0_24px_70px_-32px_rgb(77_141_255/0.35)] sm:p-7";

function TileHeading({ icon: Icon, title, body }: { icon: typeof Gauge; title: string; body: string }) {
  return (
    <>
      <span className="grid size-10 place-items-center rounded-[10px] bg-paper/[0.06] text-electric transition-transform duration-300 group-hover/tile:-rotate-6 group-hover/tile:scale-110">
        <Icon className="size-5 stroke-[1.7]" aria-hidden />
      </span>
      <h3 className="mt-5 text-[22px] font-semibold leading-tight tracking-[-0.025em] text-paper">{title}</h3>
      <p className="mt-2 max-w-[380px] text-[15px] leading-snug text-paper/55">{body}</p>
    </>
  );
}

const COLUMNS = [
  { name: "To do", cards: ["Install card readers", "Train office staff"] },
  { name: "In progress", cards: ["Run network cabling"] },
  { name: "Done", cards: ["Site survey"] },
];

function Product() {
  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#090b10] py-24 text-paper lg:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-28 size-[420px] rounded-full bg-electric/[0.05] blur-[120px]" aria-hidden />
      <div className="relative mx-auto max-w-[1080px] px-4">
        <Reveal className="max-w-[640px]">
          <Eyebrow>Product</Eyebrow>
          <h2 id="product-title" className={`mt-5 ${heading}`}>
            Everything a Project Needs, in One Place
          </h2>
          <p className="mt-5 text-lg leading-snug text-paper/55">
            Plan the work, track the money, hear about problems early, and hand the client a report when they ask.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="md:col-span-2">
            <div className={`${tile} h-full`}>
              <TileHeading
                icon={KanbanSquare}
                title="A Board for Every Project"
                body="Drag tasks from To do to Done. Members see their own work across every project on My tasks."
              />
              <div className="mt-7 grid grid-cols-3 gap-2 text-[12.5px]" aria-hidden>
                {COLUMNS.map((col, i) => (
                  <div key={col.name} className="min-w-0 rounded-xl bg-black/30 p-2.5">
                    <p className="px-1 text-paper/45">{col.name}</p>
                    <div className="mt-2 space-y-1.5">
                      {col.cards.map((c, j) => (
                        <p
                          key={c}
                          className="pop-seq"
                          style={{ "--i": i * 2 + j } as React.CSSProperties}
                        >
                          <span
                            className={`block truncate rounded-lg border border-paper/10 bg-paper/[0.04] px-2.5 py-2 text-paper/85 ${col.name === "In progress" ? "anim-float" : ""}`}
                          >
                            {c}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className={`${tile} flex h-full flex-col border-electric/25 bg-gradient-to-br from-electric/[0.22] via-[#111825]/95 to-[#0d1119] text-paper`}>
              <Gauge className="size-7 stroke-[1.7] text-electric" aria-hidden />
              <p className="mt-auto pt-10 text-[64px] font-semibold leading-none tracking-[-0.06em]">
                <CountUp value={6} />
                <span className="ml-2 text-[28px] tracking-[-0.03em]">signals</span>
              </p>
              <p className="mt-3 text-[15px] leading-snug text-paper/65">
                Schedule, deadlines, budget, milestones, blockers and silence, rolled into one health score.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className={`${tile} h-full`}>
              <TileHeading
                icon={MessageSquareWarning}
                title="Updates That Surface Blockers"
                body="Members post progress in seconds and flag anything in the way. Managers hear about it at once."
              />
              <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#f0a070]/25 bg-[#f0a070]/[0.08] p-3" aria-hidden>
                <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-[#f0a070] text-ink">
                  <span className="absolute inset-0 rounded-full bg-[#f0a070]/60 motion-safe:animate-ping motion-safe:[animation-duration:2s]" />
                  <MessageSquareWarning className="relative size-4" />
                </span>
                <span className="text-[13px] text-paper/80">Blocked: waiting for network ports</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className={`${tile} h-full`}>
              <TileHeading
                icon={Wallet}
                title="Budgets That Warn You"
                body="Record expenses as they happen. Managers and admins are notified at 80% and again at 100%."
              />
              <div className="mt-6" aria-hidden>
                <div className="flex justify-between text-[12.5px] text-paper/55">
                  <span>₹2,40,000 of ₹3,00,000</span>
                  <span className="text-paper">80%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-paper/10">
                  <div className="grow-x h-2 w-4/5 rounded-full bg-electric" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className={`${tile} h-full`}>
              <TileHeading
                icon={BellRing}
                title="Deadline Alerts"
                body="Every morning, assignees hear about tasks due in the next two days, and managers about overdue ones."
              />
              <div className="mt-6 flex gap-2 text-[12.5px]" aria-hidden>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-electric/12 px-3 py-1 text-electric">
                  <span className="size-1.5 rounded-full bg-electric motion-safe:animate-pulse" />
                  Due in 2 days
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0a070]/15 px-3 py-1 text-[#f0a070]">
                  <span className="size-1.5 rounded-full bg-[#f0a070] motion-safe:animate-pulse" />
                  Overdue
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className={`${tile} h-full`}>
              <TileHeading
                icon={GanttChart}
                title="Milestones and a Timeline"
                body="Set the milestones that matter and see every task and deadline laid out against today."
              />
              <div className="relative mt-8 h-12" aria-hidden>
                <div className="grow-x absolute inset-x-0 top-1/2 h-px bg-paper/15" />
                {[12, 45, 80].map((left, i) => (
                  <span
                    key={left}
                    className={`pop-diamond absolute top-1/2 size-3 rounded-[3px] ${
                      i < 2 ? "bg-electric" : "border border-paper/40 bg-ink"
                    }`}
                    style={{ left: `${left}%`, "--i": i } as React.CSSProperties}
                  />
                ))}
                <span className="absolute left-[62%] top-0 h-full w-px bg-lilac motion-safe:animate-pulse" />
                <span className="absolute left-[62%] top-0 -translate-x-1/2 -translate-y-4 rounded bg-lilac px-1.5 text-[10px] font-semibold text-ink">
                  Today
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60} className="md:col-span-2">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-[20px] border border-electric/20 bg-gradient-to-br from-[#151a24] via-[#0e1118] to-electric/[0.1] p-7 text-paper shadow-[0_24px_80px_-52px_rgb(77_141_255/0.5)] backdrop-blur-xl sm:p-8">
              <div
                className="anim-spin-slow pointer-events-none absolute -bottom-24 -right-10 size-[320px] rounded-full border-[40px] border-dashed border-electric/[0.12]"
                aria-hidden
              />
              <FolderLock className="size-7 stroke-[1.7] text-electric" aria-hidden />
              <div className="relative mt-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="max-w-[420px] text-[22px] font-semibold leading-tight tracking-[-0.025em]">
                    Documents kept with the project they belong to.
                  </p>
                  <p className="mt-2 max-w-[420px] text-[15px] leading-snug text-paper/55">
                    Plans, invoices and site photos, stored privately and visible only to the project&apos;s team.
                  </p>
                </div>
                <Link
                  href="/register"
                  className="group inline-flex h-10 items-center gap-2 rounded-[10px] bg-electric-deep px-4 text-[15px] font-semibold text-on-color transition-[filter,transform] hover:brightness-110 active:translate-y-px"
                >
                  Try it
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── How it works ───────────────────────────── */

const STEPS = [
  {
    title: "Create a project",
    body: "Set the dates, the budget and the team. Add milestones for the moments that matter.",
    sample: "PRJ-002 · 01 Oct → 15 Dec",
  },
  {
    title: "Run the work",
    body: "Assign tasks on the board, record expenses, and let members post updates as they go.",
    sample: "Run network cabling → In progress",
  },
  {
    title: "Act on the score",
    body: "The health score drops when something slips and tells you why, so you fix it before it is late.",
    sample: "On track → At risk: 2 overdue tasks",
  },
];

const STATS = [
  { value: 3, suffix: "", label: "roles, each seeing only what it should" },
  { value: 80, suffix: "%", label: "of budget used before the first warning" },
  { value: 14, suffix: "", label: "days of silence before a project loses points" },
];

function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 border-y border-paper/[0.06] bg-[#0c0f15] py-24 text-paper lg:py-32">
      <div className="mx-auto max-w-[1080px] px-4">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title" className={`mt-5 ${heading}`}>
              Built for Teams With Deadlines
            </h2>
            <p className="mt-5 max-w-[440px] text-lg leading-snug text-paper/55">
              No spreadsheets to chase and no status meetings to find out what is late. Three steps, and every
              project tells you how it is doing.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-3" aria-hidden>
              <div className="anim-float flex h-[200px] flex-col justify-between rounded-[16px] border border-paper/10 bg-gradient-to-br from-paper/[0.07] to-paper/[0.02] p-5 text-paper shadow-[0_24px_70px_-52px_rgb(0_0_0/0.9)] backdrop-blur-xl lg:h-[240px]">
                <span className="font-mono text-[12px] uppercase tracking-wide text-paper/50">PRJ-001</span>
                <span>
                  <CountUp value={92} className="block text-[56px] font-bold leading-none tracking-[-0.06em]" />
                  <span className="mt-2 inline-block rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[12px] font-semibold text-emerald-200">
                    On track
                  </span>
                </span>
              </div>
              <div className="anim-float mt-8 flex h-[200px] flex-col justify-between rounded-[16px] border border-paper/10 bg-gradient-to-br from-electric/[0.13] via-paper/[0.04] to-paper/[0.015] p-5 text-paper shadow-[0_24px_70px_-52px_rgb(77_141_255/0.5)] backdrop-blur-xl [animation-delay:-2.5s] lg:h-[240px]">
                <span className="font-mono text-[12px] uppercase tracking-wide text-paper/50">PRJ-002</span>
                <span>
                  <CountUp value={58} className="block text-[56px] font-bold leading-none tracking-[-0.06em]" />
                  <span className="mt-2 inline-block rounded-full bg-amber-300/15 px-2.5 py-0.5 text-[12px] font-semibold text-amber-200">
                    At risk
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <ol className="relative space-y-4 lg:pt-16">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <li className="group flex gap-5 rounded-[18px] border border-paper/[0.09] bg-gradient-to-br from-paper/[0.06] to-paper/[0.02] p-6 shadow-[0_20px_70px_-50px_rgb(0_0_0/0.9)] backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-electric/25 hover:shadow-[0_20px_50px_rgb(77_141_255/0.1)]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-electric/20 bg-electric/[0.1] font-mono text-[14px] text-electric transition-transform duration-500 group-hover:rotate-[360deg]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-snug text-paper/55">{step.body}</p>
                    <code className="mt-4 inline-block max-w-full truncate rounded-lg border border-paper/[0.08] bg-[#080a0f]/70 px-3 py-1.5 font-mono text-[12.5px] text-electric">
                      {step.sample}
                    </code>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-paper/[0.08] bg-paper/[0.08] sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="bg-[#0c0f15] p-7 transition-colors hover:bg-paper/[0.04]">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[52px] font-semibold leading-none tracking-[-0.05em]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-3 text-[15px] text-paper/50">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────────────────────────── Roles ───────────────────────────── */

function Roles() {
  return (
    <section id="roles" aria-labelledby="roles-title" className="relative isolate scroll-mt-20 bg-ink py-24 text-paper lg:py-32">
      <div className="mx-auto max-w-[1080px] px-4">
        <Reveal className="max-w-[640px]">
          <Eyebrow>Roles</Eyebrow>
          <h2 id="roles-title" className={`mt-5 ${heading}`}>
            A Normal Week With ProjectPulse
          </h2>
        </Reveal>
        <RoleTabs />
        <Reveal className="mt-4">
          <div className="relative flex min-h-[180px] items-center overflow-hidden rounded-[20px] border border-paper/[0.1] bg-gradient-to-r from-paper/[0.055] via-[#11141b] to-electric/[0.12] px-7 py-10 shadow-[0_24px_70px_-52px_rgb(0_0_0/0.85)] backdrop-blur-xl sm:px-10">
            <span className="anim-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-electric/[0.1] to-transparent" aria-hidden />
            <p className="relative max-w-[340px] text-[22px] font-semibold leading-tight tracking-[-0.025em]">
              Managers and members, looking at the same project.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────────── Reports ───────────────────────────── */

function Reports() {
  const links = [
    { label: "Printable status report", note: "One page per project, ready for the client", href: "/register", icon: FileBarChart },
    { label: "CSV exports", note: "Projects, tasks and expenses for any spreadsheet", href: "/register", icon: FileDown },
  ];
  return (
    <section
      id="reports"
      aria-labelledby="reports-title"
      className="scroll-mt-20 border-t border-paper/[0.06] bg-[#090b10] py-24 text-paper lg:py-32"
    >
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <Eyebrow>Reports</Eyebrow>
          <h2 id="reports-title" className="mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.05em]">
            The Status Report Writes Itself
          </h2>
          <p className="mt-5 max-w-[420px] text-lg leading-snug text-paper/55">
            Progress, schedule, budget and the reasons behind the score, on one page. Print it, or export the
            raw data to CSV.
          </p>
          <ul className="mt-8 space-y-2.5">
            {links.map(({ label, note, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex items-center gap-4 rounded-[14px] border border-paper/[0.07] bg-paper/[0.02] px-4 py-3.5 transition-colors hover:border-electric/30 hover:bg-paper/[0.04]"
                >
                  <Icon className="size-5 text-electric transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" aria-hidden />
                  <span>
                    <span className="block text-[15px] font-semibold">{label}</span>
                    <span className="block text-[13px] text-paper/45">{note}</span>
                  </span>
                  <ArrowRight
                    className="ml-auto size-4 text-paper/35 transition-transform group-hover:translate-x-0.5 group-hover:text-electric"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          delay={80}
          className="min-w-0 rounded-[20px] border border-paper/[0.1] bg-gradient-to-br from-paper/[0.05] to-electric/[0.04] p-1.5 shadow-[0_30px_90px_-64px_rgb(77_141_255/0.45)] backdrop-blur-xl"
        >
          <ReportPanel />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────────── FAQ ───────────────────────────── */

const FAQ = [
  {
    q: "How is the health score worked out?",
    a: "Each active project starts at 100 and loses points for falling behind schedule, overdue tasks, spending ahead of progress, missed milestones, open blockers and going 14 days without an update. 75 and above is On track, 50 and above is At risk, below that is Off track. The project page lists every reason.",
  },
  {
    q: "Who can see what?",
    a: "Admins see everything and manage accounts. Managers see and run the projects they manage. Members see the projects they belong to and the tasks assigned to them.",
  },
  {
    q: "When do people get notified?",
    a: "Members hear when they are assigned a task and when their tasks are due soon or overdue. Managers also hear when a blocker is reported, when tasks go overdue, and when spending passes 80% and 100% of the budget.",
  },
  {
    q: "Where are documents stored?",
    a: "Privately, alongside the project. Only signed-in members of that project can download them.",
  },
  {
    q: "Can I get my data out?",
    a: "Yes. Managers and admins can print a status report for any project and export projects, tasks and expenses to CSV.",
  },
];

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-t border-paper/[0.06] bg-[#0c0f15] py-24 text-paper lg:py-32">
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="mt-5 text-[clamp(2.1rem,4vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.05em]">
            Questions, Answered Plainly
          </h2>
        </Reveal>
        <div className="divide-y divide-paper/10 border-y border-paper/10">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold tracking-[-0.015em] transition-colors hover:text-electric [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper/10 bg-paper/[0.04] text-paper/60 transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:border-electric/30 group-open:bg-electric-deep group-open:text-on-color">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="faq-answer max-w-[600px] pb-6 text-[15.5px] leading-relaxed text-paper/55">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── Footer ───────────────────────────── */

const FOOTER_LINKS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  { title: "Product", links: NAV.map((n) => ({ label: n.label, href: `#${n.id}` })) },
  {
    title: "Project",
    links: [
      { label: "Interactive preview", href: "#demo" },
      { label: "Source on GitHub", href: "https://github.com/ayush-dev-001/LPU_Project", external: true },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Get started", href: "/register" },
      { label: "Sign in", href: "/login" },
    ],
  },
];

function Footer() {
  const linkClass = "inline-flex items-center gap-1 text-[15px] text-paper/60 transition-colors hover:text-paper";
  return (
    <footer className="relative overflow-hidden bg-[#090b10] text-paper">
      <div className="mx-auto max-w-[1080px] px-4 pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-electric/25 bg-gradient-to-br from-electric/[0.17] via-[#111722] to-[#0b0e14] px-7 py-12 text-paper shadow-[0_36px_110px_-68px_rgb(77_141_255/0.65)] backdrop-blur-xl sm:px-12 sm:py-14">
            <div
              className="anim-spin-slow pointer-events-none absolute -bottom-24 -right-10 size-[320px] rounded-full border-[40px] border-dashed border-electric/[0.16]"
              aria-hidden
            />
            <div
              className="anim-spin-slow pointer-events-none absolute -bottom-40 right-24 size-[320px] rounded-full border-[40px] border-dashed border-paper/[0.08] [animation-direction:reverse]"
              aria-hidden
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.02] tracking-[-0.05em]">
                  Know How Every Project Is Doing
                </h2>
                <p className="mt-4 max-w-[420px] text-lg leading-snug text-paper/65">
                  Create an account, add your first project, and let the health score do the chasing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="group inline-flex h-12 items-center gap-2 rounded-[10px] bg-electric-deep px-5 text-lg font-semibold text-on-color transition-[filter,transform] hover:brightness-110 active:translate-y-px"
                >
                  Get started free
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-12 items-center rounded-[10px] border border-paper/20 bg-paper/[0.03] px-5 text-lg font-semibold text-paper transition-colors hover:bg-paper/[0.08]"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 pb-14 pt-20 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[280px] text-[15px] leading-snug text-paper/50">
              Project monitoring for small teams. Every project, every role, one place.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_LINKS.map(({ title, links }) => (
              <div key={title}>
                <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-paper/40">{title}</h3>
                <ul className="mt-5 space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          {...(link.external && { target: "_blank", rel: "noreferrer" })}
                          className={linkClass}
                        >
                          {link.label}
                          {link.external && <span className="sr-only">(opens in a new tab)</span>}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/[0.08] py-7 text-[14px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ProjectPulse · A college team project</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
