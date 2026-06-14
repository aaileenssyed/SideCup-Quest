import Link from "next/link";
import { Header } from "@/components/Header";

export default function ReportsPage() {
  return (
    <main className="min-h-screen cyber-grid bg-[#05070a] text-white">
      <Header />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-bold uppercase tracking-[0.18em] text-[#f4b439] transition hover:text-white">
          ← Back to SideQuest Cup
        </Link>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-black/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:p-10">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#51ff9a]/80">reports / writeups</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">Build receipts go here.</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/68">
            This page will hold project writeups, screenshots, module notes, lessons learned, and final case-study summaries as the sidequests are built.
          </p>

          <div className="mt-10 rounded-3xl border border-[#f4b439]/20 bg-[#f4b439]/[0.06] p-5">
            <h2 className="text-xl font-black text-white">Planned report format</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "What I built",
                "Why it matters",
                "Security concepts practiced",
                "Screenshots and evidence",
                "What broke or changed",
                "What I would improve next",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-black/35 p-4 text-sm font-bold text-white/70">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
