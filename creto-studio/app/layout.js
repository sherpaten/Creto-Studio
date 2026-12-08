import "./globals.css";
import { SITE_URL, ORGANIZATION_ID, WEBSITE_ID, structuredData } from "@/lib/siteMetadata";
import Script from "next/script";
import ScrollProgress from "@/components/ScrollProgress";
import RouteMotion from "@/components/RouteMotion";
import { SoundProvider } from "@/components/SoundProvider";
import { plusJakarta, inter } from "./fonts";
import AIChatWidget from "@/components/AIChatWidget";
import AmbientMotionControl from "@/components/AmbientMotionControl";

export const metadata = {
  metadataBase: new URL("https://cretostudio.com"),
  title: {
    default: "Creto Studio | Web, Mobile, AI & Digital Solutions",
    template: "%s | Creto Studio",
  },
  description:
    "Creto Studio designs and builds websites, mobile apps, e-commerce experiences, custom software, AI solutions, and digital growth experiences for ambitious businesses.",
  applicationName: "Creto Studio",
  openGraph: {
    type: "website",
    url: "https://cretostudio.com",
    siteName: "Creto Studio",
    title: "Creto Studio | Digital Products Built for What's Next",
    description:
      "Websites, mobile apps, e-commerce, AI-powered software, and digital experiences built around your business goals.",
    images: [{ url: "/tabimage.jpg", width: 1200, height: 630, alt: "Creto Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creto Studio | Digital Products Built for What's Next",
    description:
      "Websites, mobile apps, e-commerce, AI-powered software, and digital experiences built around your business goals.",
    images: ["/tabimage.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${inter.variable}`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K7NPXSLJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K7NPXSLJ');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Creto Studio", url: SITE_URL + "/", logo: SITE_URL + "/logo.png", email: "info@cretostudio.com", telephone: "+9779747457986", address: { "@type": "PostalAddress", addressCountry: "NP" }, sameAs: ["https://www.instagram.com/creto421", "https://x.com/Cretostudi5iyb", "https://www.linkedin.com/company/creto-studio/"] },
            { "@type": "WebSite", "@id": WEBSITE_ID, name: "Creto Studio", url: SITE_URL + "/", publisher: { "@id": ORGANIZATION_ID }, inLanguage: "en" }
          ]
        }) }} />
        <SoundProvider>
          <ScrollProgress />
          <RouteMotion />
          {children}
          <AIChatWidget />
          <AmbientMotionControl />
        </SoundProvider>
      </body>
    </html>
  );
}
