import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { POSTS } from "@/lib/blog";
const changed = Object.fromEntries(POSTS.map((p) => [`/blog/${p.slug}`, p.updated]));
export default function sitemap() {
  return ["", ...ROUTES.map(([p]) => p)].map((p) => ({ url: SITE.url + p, ...(changed[p] && { lastModified: changed[p] }) }));
}
