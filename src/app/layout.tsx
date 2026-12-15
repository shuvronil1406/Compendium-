import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { BootSequence } from "@/components/intro/BootSequence";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { TopographyBackground } from "@/components/motion/TopographyBackground";
import { social } from "@/data/social";
import { boska, martianMono, switzer } from "@/lib/fonts";
import { siteConfig, siteUrl } from "@/lib/site";
import { themeCss } from "@/lib/tokens";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: "%s | Shuvronil",
  },
  description: siteConfig.description,
  applicationName: "Shuvronil — Portfolio",
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Shuvronil",
    "Shuvronil Ganguly",
    "full-stack engineer",
    "full-stack AI",
    "multi-agent systems",
    "LLM evaluation",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: siteConfig.fullName,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EDE4CF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1210" },
  ],
};

const themeScript = `(function(){try{var root=document.documentElement;var storedTheme=localStorage.getItem("theme");var dark=storedTheme?storedTheme==="dark":true;root.classList.toggle("dark",dark);root.classList.toggle("light",!dark);root.style.colorScheme=dark?"dark":"light";var storedMotion=localStorage.getItem("motion");var reduce=storedMotion?storedMotion==="reduced":window.matchMedia("(prefers-reduced-motion: reduce)").matches;root.classList.toggle("reduce-motion",reduce);}catch(error){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.fullName,
  alternateName: "Shuvronil",
  url: siteUrl,
  jobTitle: "Full-stack engineer working with AI",
  knowsAbout: [
    "Full-stack development",
    "Multi-agent orchestration",
    "Machine learning systems",
    "LLM guardrail evaluation",
  ],
  sameAs: social.links
    .filter((link) => link.external)
    .map((link) => link.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${boska.variable} ${switzer.variable} ${martianMono.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <noscript>
          <style>{".boot{display:none!important}"}</style>
        </noscript>
        <AppProviders>
          <SmoothScroll />
          <div aria-hidden="true" className="tabletop-paper" />
          <div aria-hidden="true" className="tabletop-plastic" />
          <TopographyBackground />
          <CustomCursor />
          <BootSequence />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </AppProviders>
        <div aria-hidden="true" className="grain" />
        <Analytics />
      </body>
    </html>
  );
}
