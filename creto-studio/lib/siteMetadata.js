export const SITE_URL = "https://cretostudio.com";
export const ORGANIZATION_ID = SITE_URL + "/#organization";
export const WEBSITE_ID = SITE_URL + "/#website";

const pageSEO = {
  "/": ["Web Development, Apps & AI | Creto Studio Nepal", "Creto Studio is a Nepal-based digital agency building responsive websites, e-commerce stores, mobile apps, AI software and digital marketing solutions."],
  "/about": ["About Our Digital Design & Development Studio", "Meet Creto Studio, an independent Nepal-based digital studio combining strategy, UI/UX design, software development and digital growth for businesses."],
  "/services": ["Web, App, AI & Digital Marketing Services", "Explore website development, online stores, mobile apps, UI/UX design, custom AI software, SEO and social media management for businesses in Nepal and abroad."],
  "/projects": ["Website Projects, App Demos & Design Concepts", "Explore Creto Studio’s selected website projects, e-commerce and software demos, and independent UI/UX design concepts."],
  "/portfolio": ["Digital Agency Portfolio & Capabilities", "Explore our digital studio’s capabilities, selected work, design approach and development process for businesses in Nepal and international markets."],
  "/packages": ["Website & Digital Marketing Packages in Nepal", "Compare Creto Studio’s website, social media management, video content and digital growth packages, with Nepal and international pricing."],
  "/contact": ["Contact Our Web & Digital Development Studio", "Contact Creto Studio in Nepal to discuss a website, online store, mobile app, custom software or digital marketing project."],
  "/services/web-development": ["Website Development in Nepal", "Build a responsive business website or custom web application with Creto Studio, including accessible design, SEO foundations and ongoing improvements."],
  "/services/ecommerce": ["E-commerce Website Development", "Create an online store with product catalogues, mobile-first shopping, checkout and payment integrations tailored to your business."],
  "/services/mobile-app-development": ["Mobile App Development for iOS & Android", "Plan, design and develop iOS, Android and cross-platform mobile apps with user-focused interfaces, API integrations and launch support."],
  "/services/ui-ux-design": ["UI/UX Design & Digital Product Design", "Design intuitive websites and mobile apps with user journeys, wireframes, interactive prototypes, interface design and reusable design systems."],
  "/services/ai-software": ["Custom Software Development & AI Automation", "Build custom business software, AI assistants, internal dashboards, API integrations and automated workflows with Creto Studio."],
  "/services/digital-marketing": ["SEO & Digital Marketing Services in Nepal", "Improve digital discoverability with technical SEO, keyword and content planning, website analytics, campaign optimisation and performance reporting."],
  "/services/social-media-management": ["Social Media Management in Nepal", "Plan social media content, creative posts, captions, publishing and performance reviews with Creto Studio’s social media management services."],
};

export function pageMetadata({ title, description, path, home = false }) {
  const [seoTitle, seoDescription] = pageSEO[path] || [title, description];
  const fullTitle = home ? seoTitle : seoTitle + " | Creto Studio";
  const url = new URL(path, SITE_URL).href;
  return {
    title: home ? { absolute: seoTitle } : seoTitle,
    description: seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website", url, siteName: "Creto Studio",
      title: fullTitle, description: seoDescription,
      images: [{ url: "/tabimage.jpg", width: 1200, height: 630, alt: "Creto Studio — digital design and development" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: seoDescription, images: ["/tabimage.jpg"] },
  };
}

export function structuredData(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
