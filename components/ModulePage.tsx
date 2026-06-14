import Link from "next/link";
import { getSidequest } from "./SidequestData";
import { Header } from "./Header";

export function ModulePage({ slug }: { slug: string }) {
  const quest = getSidequest(slug);

  if (!quest) {
    return null;
  }

  const hasLink = Boolean(quest.labUrl);

  return (
    <main className="min-h-screen cyber-grid bg-[#05070a] text-white">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-28 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-bold uppercase tracking-[0.18em] text-[#f4b439] transition hover:text-white">
          ← Back to SideQuest Cup
        </Link>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-black/60 shadow-2xl backdrop-blur-xl">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em]" style={{ color: quest.accent }}>
                  {quest.signal} / planned module
                </p>
                <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">{quest.title}</h1>
                <p className="mt-3 text-lg font-bold" style={{ color: quest.accent }}>
                  {quest.label}
                </p>
              </div>
              
            </div>

            <p className="mt-8 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">{quest.description}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={hasLink ? quest.labUrl : "#"}
                target={hasLink ? "_blank" : undefined}
                rel={hasLink ? "noreferrer" : undefined}
                aria-disabled={!hasLink}
                className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-black transition ${
                  hasLink
                    ? "bg-[#f0b13d] text-black hover:-translate-y-0.5 hover:bg-[#ffd36f]"
                    : "cursor-not-allowed border border-white/12 bg-white/[0.045] text-white/45"
                }`}
              >
                {hasLink ? "Open hosted lab" : "Hosted lab coming soon"}
              </a>
            </div>

            <div id="sidequest-details" className="mt-10 grid gap-5 lg:grid-cols-2">
              <section className="terminal-card rounded-3xl p-5 sm:p-6">
                <h2 className="text-xl font-black text-white">Planned build</h2>
                <div className="mt-5 space-y-3">
                  {quest.plannedFeatures.map((feature) => (
                    <div key={feature} className="flex gap-3 rounded-2xl bg-white/[0.04] p-4 text-sm leading-6 text-white/70">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: quest.accent }} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="gold-card rounded-3xl p-5 sm:p-6">
                <h2 className="text-xl font-black text-white">What this demonstrates</h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {quest.demonstrates.map((skill) => (
                    <span key={skill} className="rounded-full border border-[#f4b439]/20 bg-[#f4b439]/10 px-4 py-2 text-sm font-bold text-[#fff5d6]">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.03] p-5 text-sm leading-6 text-white/50 sm:p-6">
            Educational cybersecurity project using simulated data only. This module will not scan, monitor, test, or interact with any real event, stadium, ticketing, team, or infrastructure systems.
          </div>
        </div>
      </section>
    </main>
  );
}
