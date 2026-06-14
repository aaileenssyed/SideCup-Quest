import { CyberCupScene } from "@/components/CyberCupScene";
import { Header } from "@/components/Header";
import { sidequests } from "@/components/SidequestData";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05070a] text-white">
      <Header />
      <CyberCupScene />

      <section id="sidequests" className="relative z-20 bg-[#05070a] px-4 pb-28 pt-16 sm:px-6 lg:px-8">
        <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#05070a] via-[#05070a] to-transparent" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#52f59c]/70">mission select</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Choose your sidequest.</h2>
            </div>
            <p className="max-w-lg text-sm leading-7 text-white/48">
              Each lab will live as its own hosted project. This hub collects the cards, context, and launch links in one place.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {sidequests.map((quest) => {
              const hasLink = Boolean(quest.labUrl);

              return (
                <article
                  key={quest.slug}
                  id={`mission-${quest.slug}`}
                  className="group scroll-mt-24 rounded-[1.6rem] border border-white/10 bg-white/[0.038] p-5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#f0b13d]/45 hover:bg-white/[0.065]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/38">{quest.signal}</span>
                    <span className="h-2.5 w-2.5 rounded-full status-dot" style={{ backgroundColor: quest.accent, color: quest.accent }} />
                  </div>

                  <h3 className="mt-5 text-2xl font-black text-white">{quest.title}</h3>
                  <p className="mt-2 text-sm font-bold" style={{ color: quest.accent }}>{quest.label}</p>
                  <p className="mt-4 min-h-[96px] text-sm leading-6 text-white/58">{quest.description}</p>

                  <div className="mt-5 rounded-2xl border border-white/8 bg-black/28 p-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/35">What this demonstrates</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {quest.demonstrates.slice(0, 3).map((skill) => (
                        <span key={skill} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-[11px] font-bold text-white/68">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={hasLink ? quest.labUrl : "#"}
                      target={hasLink ? "_blank" : undefined}
                      rel={hasLink ? "noreferrer" : undefined}
                      aria-disabled={!hasLink}
                      className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-5 py-3 text-sm font-black transition ${
                        hasLink
                          ? "bg-[#f0b13d] text-black hover:-translate-y-0.5 hover:bg-[#ffd36f]"
                          : "cursor-not-allowed border border-white/12 bg-white/[0.045] text-white/45"
                      }`}
                    >
                      {hasLink ? "Open hosted lab" : "Coming soon"}
                    </a>

                    <Link
                      href={`/${quest.slug}`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-white/10 px-5 py-3 text-sm font-black text-white/75 transition hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/[0.06]"
                    >
                      View brief
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
