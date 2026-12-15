const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shuvronil.vercel.app";

export const siteUrl = rawUrl.replace(/\/$/, "");

export const siteConfig = {
  name: "Shuvronil",
  fullName: "Shuvronil Ganguly",
  title: "Shuvronil | Full Stack Engineer Working with AI",
  description:
    "Shuvronil Ganguly, a third-year B.Tech CSE (AI) student in India building full-stack products, multi-agent systems, and LLM evaluation harnesses.",
  url: siteUrl,
  locale: "en_US",
  twitter: "@Shuvronil_1406",
} as const;

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
