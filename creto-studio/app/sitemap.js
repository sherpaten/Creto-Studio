import { SITE_URL } from "@/lib/siteMetadata";
import { serviceContent } from "./services/service-content";

export default function sitemap() {
  const routes = ["/", "/about", "/services", "/projects", "/packages", "/portfolio", "/contact",
    ...Object.keys(serviceContent).map(slug => `/services/${slug}`)];
  return routes.map(path => ({ url: new URL(path, SITE_URL).href }));
}
