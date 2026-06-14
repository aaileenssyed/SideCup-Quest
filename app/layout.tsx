import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SideQuest Cup",
  description:
    "A mobile-first cybersecurity lab hub for matchday operations, SOC/NOC, networking, IAM, threat intel, and security awareness.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
