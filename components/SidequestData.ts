export type Sidequest = {
  slug: string;
  title: string;
  label: string;
  description: string;
  accent: string;
  signal: string;
  demonstrates: string[];
  plannedFeatures: string[];
  labUrl: string;
};

export const sidequests: Sidequest[] = [
  {
    slug: "matchdaysec",
    title: "MatchdaySec",
    label: "SOC/NOC Simulator",
    description:
      "Run one guided matchday incident path: review alerts, choose a response, and learn how analysts reason under pressure.",
    accent: "#f4b439",
    signal: "SOC/NOC",
    demonstrates: ["Alert triage", "Incident response", "Service-impact thinking", "Stakeholder communication"],
    plannedFeatures: ["Operations dashboard", "Alert queue", "Incident decision path", "Guided analyst feedback"],
    labUrl: "https://matchday-sec.vercel.app/",
  },
  {
    slug: "stadiumnet",
    title: "StadiumNet",
    label: "Network Architecture Lab",
    description:
      "Explore a stadium-style network map with real infrastructure zones, controls, logs, and segmentation notes.",
    accent: "#51ff9a",
    signal: "NETWORK",
    demonstrates: ["Network segmentation", "Firewall logic", "DNS/DHCP reasoning", "Logging and monitoring awareness"],
    plannedFeatures: ["Clickable stadium map", "Network zone panels", "Control recommendations", "Example alerts"],
    labUrl: "",
  },
  {
    slug: "uptime",
    title: "Matchday Uptime",
    label: "NOC Monitor",
    description:
      "Watch simulated service health rotate between normal matchday load and surge conditions.",
    accent: "#63b3ff",
    signal: "UPTIME",
    demonstrates: ["NOC monitoring", "Latency and uptime concepts", "Service degradation", "Incident history review"],
    plannedFeatures: ["Service health cards", "Two rotating data states", "Regional latency panels", "Incident history"],
    labUrl: "",
  },
  {
    slug: "domain-watch",
    title: "Domain Watch",
    label: "Threat Intel Dashboard",
    description:
      "Review fictional matchday scam domains with risk scoring, suspicious patterns, and analyst notes.",
    accent: "#c084fc",
    signal: "THREAT INTEL",
    demonstrates: ["Phishing analysis", "Domain risk review", "DNS awareness", "Threat-intel communication"],
    plannedFeatures: ["Suspicious domain table", "Risk filters", "Scam-pattern notes", "Recommended actions"],
    labUrl: "",
  },
  {
    slug: "access-board",
    title: "Access Board",
    label: "IAM Review Lab",
    description:
      "Review vendors, staff, media, and temporary event access decisions through an IAM/GRC lens.",
    accent: "#ff7a18",
    signal: "IAM",
    demonstrates: ["RBAC", "Least privilege", "Access expiration", "Audit evidence and reasoning"],
    plannedFeatures: ["Access request board", "Approve/deny/modify decisions", "Vendor-heavy examples", "Audit notes"],
    labUrl: "",
  },
  {
    slug: "ticketshield",
    title: "TicketShield",
    label: "Scam Awareness Lab",
    description:
      "Classify fake tickets, livestream scams, QR-code traps, and payment warnings as safe, suspicious, or malicious.",
    accent: "#ff5d8f",
    signal: "AWARENESS",
    demonstrates: ["Security awareness", "Social engineering detection", "User education", "Clear risk communication"],
    plannedFeatures: ["Light quiz flow", "Red flag reveal", "Safer-action tips", "Shareable scam examples"],
    labUrl: "",
  },
];

export function getSidequest(slug: string) {
  return sidequests.find((quest) => quest.slug === slug);
}
