import { collectionPaths } from "@/lib/resources";
import { policyLinks } from "@/lib/policies";
import { SITE_URL } from "@/lib/siteMetadata";
import { serviceContent } from "./services/service-content";

export default function sitemap() {
  const routes = ["/", "/about", "/services", "/projects", "/packages", "/portfolio", "/contact", "/estimate", ...collectionPaths,
    ...Object.keys(serviceContent).map(slug => `/services/${slug}`), ...policyLinks.map(item => item.href)];
  return routes.map(path => ({ url: new URL(path, SITE_URL).href }));
}
