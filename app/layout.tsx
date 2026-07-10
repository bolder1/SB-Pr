import type { Metadata, Viewport } from "next";
// Self-hosted fonts (no build-time or runtime Google Fonts request)
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { site } from "@/lib/site";
import { AmbientBackground } from "@/components/webgl/AmbientBackground";
import { BottomToolbar } from "@/components/layout/BottomToolbar";
import { ContactFooter } from "@/components/layout/ContactFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { KeyboardShortcuts } from "@/components/layout/KeyboardShortcuts";

const description =
  "Senior Product Designer crafting secure, human-centered SaaS experiences — enterprise product UI, marketing design, and motion.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description,
  keywords: [
    "Product Designer",
    "Senior Product Designer",
    "UX Design",
    "Enterprise SaaS",
    "Security Products",
    "Atlassian",
    "Design Systems",
    "miniOrange",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0C0C0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] antialiased">
        <SkipLink />
        <AmbientBackground />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <ContactFooter />
        <BottomToolbar />
        <KeyboardShortcuts />
      </body>
    </html>
  );
}
