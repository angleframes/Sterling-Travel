import type { Metadata, Viewport } from "next";
import { Outfit, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";

const outfit = Outfit({ subsets: ["latin", "latin-ext"], variable: "--font-outfit", weight: ["400", "500", "600", "700"], display: "swap" });
const poppins = Poppins({ subsets: ["latin", "latin-ext"], variable: "--font-poppins", weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Holidays, Visas, Cruises & Umrah from the UAE`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Keep sample content out of search results until real content is in place.
  robots: site.showSampleNotices ? { index: false, follow: false } : undefined,
  openGraph: {
    siteName: site.name,
    type: "website",
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
