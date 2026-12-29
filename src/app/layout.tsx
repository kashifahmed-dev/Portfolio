import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import PortfolioShell from "./components/PortfolioShell";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kashif.is-a.dev"),
  title: "Kashif Ahmead | Full-Stack & Systems Developer",
  description:
    "Full-stack and systems developer in Dehradun building production web software, typed backend APIs, and local-first desktop tooling with TypeScript, Next.js, Node.js, Python, and C#.",
  openGraph: {
    title: "Kashif Ahmead | Full-Stack & Systems Developer",
    description:
      "Production web software, typed backend APIs, and local-first desktop tooling. Seeking paid software engineering internships for 2026.",
    url: "https://kashif.is-a.dev",
    siteName: "Kashif Ahmead",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashif Ahmead | Full-Stack & Systems Developer",
    description:
      "Production web software, typed backend APIs, and local-first desktop tooling. Seeking paid software engineering internships for 2026.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("ka-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
