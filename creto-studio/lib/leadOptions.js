export const serviceOptions = {
  "web-development": "Web Development",
  "ecommerce": "E-Commerce Solutions",
  "mobile-app-development": "Mobile App Development",
  "ui-ux-design": "UI/UX Design",
  "ai-software": "AI & Software Solutions",
  "digital-marketing": "SEO & Digital Marketing",
  "social-media-management": "Social Media Management",
  "video-content": "Video Editing & Content Creation"
};
export const packageServices = { "starter-website": "web-development", "business-website": "web-development", "social-media": "social-media-management", "video-content": "video-content", "digital-growth": "digital-marketing" };
export const timelines = ["As soon as practical", "Within 1–2 months", "Within 3–6 months", "Flexible / exploring"];
export const budgets = ["Not decided yet", "Published package budget", "Custom budget — discuss with studio"];
export const needs = ["Design and user experience", "Content management", "Payments or booking", "API or system integrations", "Ongoing support"];
export function trackLeadEvent(event) {
  try {
    if (localStorage.getItem("creto-optional-tracking-v1") !== "allow") return;
    if (!["project_estimate_continue", "project_enquiry_success"].includes(event)) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event });
  } catch { /* Optional analytics must never interrupt an enquiry. */ }
}
