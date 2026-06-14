# SideQuest Cup

SideQuest Cup is a dark, mobile-first cybersecurity lab hub for matchday-themed sidequests across SOC/NOC, networking, IAM, uptime monitoring, suspicious domain review, and scam awareness.

## Version 1

This version includes:

- Scroll-based cyber cup hero
- 3D-ish trophy made from binary styling
- Mission cards around the cup on desktop
- Mobile-friendly stacked sidequest cards
- About page
- Reports page
- Six placeholder sidequest module pages
- Safety disclaimer and simulated-data-only boundary

## Sidequests

- MatchdaySec — SOC/NOC Simulator
- StadiumNet — Network Architecture Lab
- Matchday Uptime — NOC Monitor
- Domain Watch — Threat Intel Dashboard
- Access Board — IAM Review Lab
- TicketShield — Scam Awareness Lab

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Safety boundary

This is an educational cybersecurity project using simulated data only. It is not affiliated with FIFA, the World Cup, teams, stadiums, ticketing providers, or any event infrastructure. Do not scan, monitor, test, or interact with real event systems.

## Adding hosted lab links

The hub is designed so each sidequest can be deployed as its own separate project.
To add a live link, open `components/SidequestData.ts` and update the `labUrl` value for that module:

```ts
labUrl: "https://your-vercel-project.vercel.app"
```

Until a link is added, the homepage and module pages will show the button as `Coming soon`.
