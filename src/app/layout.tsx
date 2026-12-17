import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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
    default: `${profile.shortName} — Software Engineer`,
    template: `%s · ${profile.shortName}`,
  },
  description: profile.intro,
  keywords: [
    "Rajvardhan Pilankar",
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Engineer",
    "System Design",
    "Next.js",
    "React",
    "FastAPI",
    "Python",
    "PostgreSQL",
    "Portfolio",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    title: `${profile.shortName} — Software Engineer`,
    description: profile.intro,
    siteName: `${profile.shortName} · Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} — Software Engineer`,
    description: profile.intro,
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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('rp-booted')){document.documentElement.setAttribute('data-boot','1')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
