import type { Metadata } from "next";
import { Inter, Cairo, Playfair_Display } from "next/font/google";
import "./globals.css";
import { getServerLocale } from "@/lib/locale-server";
import { getStoreSettings } from "@/lib/db";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getStoreSettings().catch(() => null);
  const title = settings?.storeNameFr || "Maison Élégance DZ";
  const description =
    settings?.taglineFr ||
    "Catalogue de mode contemporaine en Algérie. Prix en DZD et commande directe via WhatsApp.";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${title} — Catalogue Mode Algérie`,
      template: `%s | ${title}`,
    },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "fr_DZ",
      alternateLocale: ["ar_DZ"],
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();
  const isRtl = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={`${inter.variable} ${cairo.variable} ${playfair.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('dz_theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={isRtl ? "font-rtl min-h-screen" : "font-ltr min-h-screen"}>
        {children}
      </body>
    </html>
  );
}
