import Link from "next/link";
import { BrandMark } from "@/components/layout/brand";
import { AuthBackgroundVideo } from "./auth-background-video";
import { VaultCard } from "./vault-card";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-10 flex min-h-dvh w-full overflow-y-auto bg-ink print:static print:bg-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-electric">
      <div className="pointer-events-none fixed inset-0 overflow-hidden print:hidden" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b0c] via-[#0b0b0c] to-[#0c1421]" />
        <AuthBackgroundVideo />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="anim-drift absolute -right-36 -top-32 size-[520px] rounded-full bg-electric/[0.14] blur-[120px]" />
        <div className="absolute -bottom-48 left-1/4 size-[420px] rounded-full bg-brand-500/[0.08] blur-[120px]" />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full opacity-50 [mask-image:linear-gradient(90deg,transparent_0%,#000_32%,#000_100%)]"
        >
          <g className="anim-draw" fill="none" stroke="#4d8dff" strokeOpacity=".44" strokeWidth="1.5">
            <path d="M290 724 C430 600 516 634 652 548 S881 377 1031 433 S1240 512 1440 333" />
            <path d="M250 823 C430 772 520 682 666 696 S883 785 1019 677 S1255 553 1440 611" />
            <path d="M520 900 C650 802 746 859 860 744 S1089 508 1200 480 S1350 390 1440 298" />
          </g>
          <g fill="#4d8dff">
            <circle className="anim-twinkle" cx="652" cy="548" r="4" />
            <circle className="anim-twinkle" cx="1031" cy="433" r="4" style={{ animationDelay: "1.1s" }} />
            <circle className="anim-twinkle" cx="1019" cy="677" r="4" style={{ animationDelay: "2.2s" }} />
            <circle className="anim-twinkle" cx="1200" cy="480" r="4" style={{ animationDelay: "0.7s" }} />
          </g>
          <g fill="none" stroke="#4d8dff" strokeOpacity=".42">
            <circle cx="652" cy="548" r="12" />
            <circle cx="1031" cy="433" r="12" />
            <circle cx="1019" cy="677" r="12" />
            <circle cx="1200" cy="480" r="12" />
          </g>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/30 to-ink/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1600px] flex-col lg:flex-row">
        <section className="hidden w-full flex-col justify-between px-10 py-10 lg:flex lg:w-[55%] xl:px-16 xl:py-12">
          <Link href="/" className="group flex w-fit items-center gap-3">
            <BrandMark className="size-10 transition-transform duration-300 group-hover:scale-105" />
            <span className="text-2xl font-bold tracking-tight text-paper">ProjectPulse</span>
          </Link>

          <div className="max-w-xl pb-8">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric/[0.08] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-electric">
              <span className="size-1.5 rounded-full bg-electric" aria-hidden />
              Project intelligence for focused teams
            </p>
            <h1 className="display text-5xl text-paper xl:text-6xl">
              See the signals.
              <span className="mt-1 block text-electric">Move work forward.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-400">
              Keep health, milestones, budgets and team updates in one clear view, so you can catch a project slipping
              while there&apos;s still time to act.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Health scores", "Milestones", "Team updates"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-xs font-medium text-slate-300 backdrop-blur"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            Every project. Every role. One shared picture.
          </p>
        </section>

        <section className="flex flex-1 flex-col items-center justify-center px-6 py-10 sm:px-10 lg:px-8 xl:px-14">
          <Link href="/" className="mb-7 flex items-center gap-2.5 lg:hidden">
            <BrandMark className="size-9" />
            <span className="text-xl font-bold tracking-tight text-paper">ProjectPulse</span>
          </Link>

          <VaultCard className="hero-pop max-w-[420px] rounded-3xl border border-white/10 bg-[#10141b]/90 p-6 shadow-[0_36px_110px_-45px_rgb(0_0_0/0.9),0_0_70px_-45px_rgb(77_141_255/0.5)] backdrop-blur-2xl sm:p-8">
            {children}
          </VaultCard>
          <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
            A clearer view starts here
          </p>
        </section>
      </div>
    </div>
  );
}
