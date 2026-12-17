import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { profile } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.shortName} — Full-Stack Developer & Forward Deployed Engineer`,
    template: `%s · ${profile.shortName}`,
  },
  description:
    "Rajvardhan Pilankar is a full-stack developer and Forward Deployed Engineer building web products end to end — from role-aware CRM platforms to offline emergency communication systems.",
  keywords: [
    "Rajvardhan Pilankar",
    "Full-Stack Developer",
    "Forward Deployed Engineer",
    "Next.js",
    "React",
    "FastAPI",
    "Python",
    "PostgreSQL",
    "Product Engineering",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    title: `${profile.shortName} — Full-Stack Developer & Forward Deployed Engineer`,
    description:
      "I build full-stack web products end to end. Currently leveling up my full-stack toolkit and building a new project alongside Clarity CRM.",
    siteName: `${profile.shortName} · Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} — Full-Stack Developer & Forward Deployed Engineer`,
    description:
      "I build full-stack web products end to end — from role-aware CRM platforms to resilient offline systems.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b0e" },
    { media: "(prefers-color-scheme: light)", color: "#f5f4ef" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
