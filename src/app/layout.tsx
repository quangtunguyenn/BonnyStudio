import type { Metadata, Viewport } from "next";
import { Petrona, Wix_Madefor_Text } from "next/font/google";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro } from "@/components/layout/Intro";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { branches, host, site } from "@/data/site";
import "./globals.css";

// Petrona: serif nét mềm, dấu tiếng Việt gọn. Wix Madefor Text: tròn trịa như chữ STUDIO trong logo, dễ đọc ở cỡ nhỏ.
const serif = Petrona({ weight: "400", subsets: ["latin", "vietnamese"], variable: "--font-petrona" });
const sans = Wix_Madefor_Text({ subsets: ["latin", "vietnamese"], variable: "--font-madefor" });

const title = `${site.name} | Chụp ảnh sơ sinh, bé và gia đình tại Hà Nội, Uông Bí`;

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name, title, description: site.description, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Bé sơ sinh mặc đồ cừu trắng chụp tại Bonny Studio" }] },
};
export const viewport: Viewport = { themeColor: "#fbf9f1" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  telephone: site.phone,
  url: host,
  image: `${host}/images/og.jpg`,
  address: { "@type": "PostalAddress", streetAddress: "TT 02, 609 Trương Định", addressLocality: "Hoàng Mai", addressRegion: "Hà Nội", addressCountry: "VN" },
  hasMap: branches[0].link,
  sameAs: [site.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-intro="" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body>
        <link rel="preload" href="/logo.webp" as="image" type="image/webp" />
        <SmoothScroll />
        <Header />
        <Intro />
        <noscript>
          <style>{".intro{display:none}html[data-intro] *{animation-play-state:running!important}html[data-intro] [data-nav-logo],html[data-intro] [data-nav-item]{opacity:1!important}"}</style>
        </noscript>
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
