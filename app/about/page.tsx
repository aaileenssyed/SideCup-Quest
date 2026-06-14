import Link from "next/link";
import { Header } from "@/components/Header";

export default function AboutPage() {
  return (
    <main className="min-h-screen cyber-grid bg-[#05070a] text-white">
      <Header />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-bold uppercase tracking-[0.18em] text-[#f4b439] transition hover:text-white">
          ← Back to SideQuest Cup
        </Link>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-black/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:p-10">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#51ff9a]/80">about the build</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">I learn better when the work has a story.</h1>

          <div className="mt-8 space-y-6 text-base leading-8 text-white/70">
            <p>
              SideQuest Cup is a cybersecurity lab hub built around matchday operations. Instead of studying SOC/NOC, networking, IAM, threat intel, uptime, and security awareness as disconnected topics, this project turns them into a connected set of sidequests.
            </p>
            <p>
              The goal is to build visible proof of cybersecurity thinking: how alerts are triaged, how networks are segmented, how temporary access should be reviewed, how suspicious domains are assessed, and how security concepts can be explained clearly to users.
            </p>
            <p>
              AI-assisted development may be used to brainstorm, prototype, debug, and structure parts of the project, but the planning, validation, security reasoning, documentation, and final decisions are reviewed manually.
            </p>
          </div>

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="terminal-card rounded-3xl p-5">
              <h2 className="text-xl font-black">Learning lanes</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-white/64">
                <li>• SOC/NOC incident flow</li>
                <li>• Network segmentation and monitoring</li>
                <li>• IAM access reviews and least privilege</li>
                <li>• Threat-intel style domain review</li>
                <li>• Phishing and scam awareness</li>
              </ul>
            </div>
            <div className="gold-card rounded-3xl p-5">
              <h2 className="text-xl font-black">Safety boundary</h2>
              <p className="mt-4 text-sm leading-6 text-white/64">
                This is an educational cybersecurity project using simulated data only. It is not affiliated with any real event, sports organization, team, stadium, vendor, ticketing provider, or infrastructure system.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
