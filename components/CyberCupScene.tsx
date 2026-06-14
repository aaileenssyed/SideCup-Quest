"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { sidequests } from "@/components/SidequestData";

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

const cardPositions = [
  "lg:left-[6%] lg:top-[28%]",
  "lg:right-[6%] lg:top-[28%]",
  "lg:left-[11%] lg:bottom-[23%]",
  "lg:right-[11%] lg:bottom-[23%]",
  "lg:left-[28%] lg:bottom-[12%]",
  "lg:right-[28%] lg:bottom-[12%]",
];

export function CyberCupScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    let mounted = true;

    const frame = () => {
      if (!mounted) return;

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const travel = Math.max(1, rect.height - window.innerHeight);
        const target = clamp(-rect.top / travel);

        // A slightly stronger lerp keeps the cup responsive without feeling twitchy.
        progressRef.current += (target - progressRef.current) * 0.105;

        if (Math.abs(target - progressRef.current) < 0.0006) {
          progressRef.current = target;
        }

        setProgress(progressRef.current);
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      mounted = false;
      cancelAnimationFrame(raf);
    };
  }, []);

  const introReveal = easeInOutCubic(clamp(progress / 0.18));
  const emerge = easeOutCubic(clamp((progress - 0.08) / 0.62));
  const cardReveal = easeInOutCubic(clamp((progress - 0.56) / 0.28));
  const titleSettle = easeInOutCubic(clamp((progress - 0.12) / 0.52));

  const cupTransform = useMemo(() => {
    const y = 560 - emerge * 560;
    const rotateY = -235 + emerge * 595;
    const rotateX = 13 - emerge * 13;
    const rotateZ = -3 + emerge * 3;
    const scale = 0.64 + emerge * 0.36;
    return `translate3d(0, ${y}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
  }, [emerge]);

  const titleTransform = useMemo(() => {
    const y = titleSettle * 168;
    const scale = 1 - titleSettle * 0.18;
    return `translate3d(0, ${y}px, 0) scale(${scale})`;
  }, [titleSettle]);

  return (
    <section ref={sectionRef} className="relative h-[315vh] overflow-clip cyber-hero-bg scanline">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-4 pt-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 hero-vignette" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#05070a] via-[#05070a]/88 to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center">
          <div
            className="absolute left-1/2 top-[31%] z-10 w-full max-w-5xl -translate-x-1/2 text-center sm:top-[30%]"
            style={{
              opacity: 0.18 + introReveal * 0.82,
              transform: `translateX(-50%) ${titleTransform}`,
            }}
          >
            <p className="text-[10px] font-black uppercase tracking-[0.38em] text-[#52f59c]/70 sm:text-xs">
              &gt; SideQuest analyst mode loading<span className="animate-blink">_</span>
            </p>
            <h1 className="mt-5 text-4xl font-black uppercase leading-[0.92] tracking-tighter text-white sm:text-6xl lg:text-7xl">
              Can you keep <span className="text-[#f0b13d]">matchday</span> online?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/42 sm:text-base">
              A cyber sidequest hub for operations, networks, access, uptime, and threat awareness.
            </p>
          </div>

          <div className="stadium-ring" />
          <div className="stadium-tunnel" />

          <div className="cup-perspective pointer-events-none absolute inset-x-0 top-[6%] z-20 flex h-[65vh] items-center justify-center sm:top-[5%] lg:top-[4%]">
            <div
              className="premium-trophy relative"
              style={{
                transform: cupTransform,
                opacity: 0.02 + emerge * 0.98,
              }}
            >
              <svg className="premium-trophy-svg" viewBox="0 0 560 760" role="img" aria-label="A premium 3D trophy cup">
                <defs>
                  <linearGradient id="goldBody" x1="105" y1="70" x2="440" y2="610" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fff3bf" />
                    <stop offset="18%" stopColor="#e6b24d" />
                    <stop offset="42%" stopColor="#9d621c" />
                    <stop offset="56%" stopColor="#f2b84a" />
                    <stop offset="78%" stopColor="#c47a20" />
                    <stop offset="100%" stopColor="#6f4516" />
                  </linearGradient>
                  <linearGradient id="goldRim" x1="110" y1="90" x2="444" y2="186" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fff8d9" />
                    <stop offset="35%" stopColor="#f4c35c" />
                    <stop offset="70%" stopColor="#9d621c" />
                    <stop offset="100%" stopColor="#f8d982" />
                  </linearGradient>
                  <linearGradient id="handleGold" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#f8d982" />
                    <stop offset="52%" stopColor="#b56d1f" />
                    <stop offset="100%" stopColor="#5d3a15" />
                  </linearGradient>
                  <linearGradient id="baseGold" x1="180" y1="470" x2="382" y2="705" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f9d779" />
                    <stop offset="50%" stopColor="#b16c22" />
                    <stop offset="100%" stopColor="#4f3215" />
                  </linearGradient>
                  <radialGradient id="cupDepth" cx="50%" cy="26%" r="65%">
                    <stop offset="0%" stopColor="#fff4bd" stopOpacity="0.52" />
                    <stop offset="58%" stopColor="#d4912b" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#05070a" stopOpacity="0.32" />
                  </radialGradient>
                  <linearGradient id="subtleEdge" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#fff5c9" stopOpacity="0.08" />
                    <stop offset="50%" stopColor="#fff5c9" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#fff5c9" stopOpacity="0.08" />
                  </linearGradient>
                </defs>

                <g className="trophy-3d-layer trophy-back">
                  <path d="M151 132C133 209 159 318 220 370L238 438H322L340 370C401 318 427 209 409 132Z" fill="#4a2d13" opacity="0.26" />
                </g>

                <g className="trophy-3d-layer trophy-handles">
                  <path
                    d="M160 150H95C67 150 48 174 56 202C78 282 126 338 202 356L215 306C165 291 135 250 121 196H164"
                    fill="none"
                    stroke="url(#handleGold)"
                    strokeWidth="28"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M400 150H465C493 150 512 174 504 202C482 282 434 338 358 356L345 306C395 291 425 250 439 196H396"
                    fill="none"
                    stroke="url(#handleGold)"
                    strokeWidth="28"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M160 150H95C67 150 48 174 56 202C78 282 126 338 202 356L215 306C165 291 135 250 121 196H164"
                    fill="none"
                    stroke="rgba(255,248,217,0.25)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M400 150H465C493 150 512 174 504 202C482 282 434 338 358 356L345 306C395 291 425 250 439 196H396"
                    fill="none"
                    stroke="rgba(255,248,217,0.25)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                <g className="trophy-3d-layer trophy-body">
                  <path d="M143 116H417C410 261 362 343 315 384H245C198 343 150 261 143 116Z" fill="url(#goldBody)" />
                  <path d="M143 116H417C410 261 362 343 315 384H245C198 343 150 261 143 116Z" fill="url(#cupDepth)" />
                  <ellipse cx="280" cy="119" rx="137" ry="37" fill="url(#goldRim)" />
                  <ellipse cx="280" cy="121" rx="108" ry="21" fill="rgba(5,7,10,0.30)" />
                  <path d="M171 143C185 267 220 336 256 368" className="trophy-subtle-line" />
                  <path d="M389 143C375 267 340 336 304 368" className="trophy-subtle-line" />
                  <path d="M206 236C244 260 316 260 354 236" className="trophy-subtle-line" />
                  <path d="M210 132C219 240 241 318 265 363" stroke="url(#subtleEdge)" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
                  <path d="M350 130C340 240 319 318 295 363" stroke="rgba(0,0,0,0.18)" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.45" />
                </g>

                <g className="trophy-3d-layer trophy-stem-base">
                  <path d="M244 382H316L334 520H226Z" fill="url(#baseGold)" />
                  <path d="M218 509H342C358 509 371 522 371 538V562H189V538C189 522 202 509 218 509Z" fill="url(#baseGold)" />
                  <path d="M158 560H402C423 560 440 577 440 598V650H120V598C120 577 137 560 158 560Z" fill="url(#baseGold)" />
                  <path d="M146 609H414" className="trophy-subtle-line" />
                  <path d="M226 522H334" className="trophy-subtle-line" />
                  <rect x="154" y="592" width="252" height="33" rx="16" fill="rgba(255,248,217,0.09)" />
                </g>
              </svg>
            </div>
          </div>

          <div
            className="pointer-events-auto absolute inset-0 z-40 hidden lg:block"
            style={{
              opacity: cardReveal,
              transform: `translate3d(0, ${(1 - cardReveal) * 18}px, 0)`,
            }}
          >
            {sidequests.map((quest, index) => (
              <a
                key={quest.slug}
                href={`#mission-${quest.slug}`}
                className={`orbital-card absolute ${cardPositions[index]} group`}
                aria-label={`Jump to ${quest.title} module card`}
              >
                <span className="orbital-signal" style={{ color: quest.accent }}>{quest.signal}</span>
                <span className="orbital-title">{quest.title}</span>
                <span className="orbital-arrow">↓</span>
              </a>
            ))}
          </div>

          <div
            className="absolute bottom-14 z-50 rounded-full border border-white/10 bg-black/34 px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.26em] text-white/45 backdrop-blur-md sm:text-xs"
            style={{
              opacity: 0.22 + cardReveal * 0.78,
              transform: `translate3d(0, ${(1 - cardReveal) * 10}px, 0)`,
            }}
          >
            {progress < 0.58 ? "Scroll to raise the cup" : "Sidequests unlocked"}
          </div>
        </div>
      </div>
    </section>
  );
}
