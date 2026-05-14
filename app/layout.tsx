import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Raid Auto-Blocker — Stop Raids in Real-Time",
  description: "Auto-block Discord raid attacks in real-time. Detects coordinated spam and applies temporary restrictions while alerting moderators with evidence."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="47cd7428-f93d-4bfa-837e-d86945340eed"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
