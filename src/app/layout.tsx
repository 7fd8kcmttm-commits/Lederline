import type { Metadata } from "next";
import { headers } from "next/headers";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Ledgerline — Reconcile your AI support spend";
const description =
  "A 30-day reconciliation for Shopify brands on Fin, Gorgias, or Zendesk AI — the real cost per completed issue, false resolution rate, and refund exposure.";

// Rendered per-request so metadata (canonical, og:image, og:url) resolves
// against the host the page is actually being served from.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  // Derive the origin from the request so og:image and canonical URLs are
  // absolute on whatever host the page is served from (preview, staging, prod).
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:4000";
  const proto =
    h.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? `${proto}://${host}`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
      "AI support ROI",
      "Shopify reconciliation",
      "Fin",
      "Gorgias AI",
      "Zendesk AI",
      "cost per resolution",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Ledgerline",
      url: siteUrl,
      images: [
        {
          url: `${siteUrl}/og`,
          width: 1200,
          height: 630,
          alt: "Ledgerline — reconcile your AI support spend",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/og`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <body>
        {children}
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
