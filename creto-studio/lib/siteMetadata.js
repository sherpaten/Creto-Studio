export const SITE_URL = "https://cretostudio.com";

export function pageMetadata({ title, description, path, home = false }) {
  const fullTitle = home ? title : `${title} | Creto Studio`;
  const url = new URL(path, SITE_URL).href;
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", url, siteName: "Creto Studio",
      title: fullTitle, description,
      images: [{ url: "/tabimage.jpg", width: 1200, height: 630, alt: "Creto Studio" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/tabimage.jpg"] },
  };
}
