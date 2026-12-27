// Every published page: used by the sitemap and the share images.
import { CASES, PAGES } from "./pages";
import { POSTS, fullCategories } from "./blog";
import { PLACES } from "./places";
export const ROUTES = [
  ["/products", "Software we build and look after"], ["/services", "From the first sketch to the support call"], ["/solutions", "Software for every kind of shop"],
  ["/portfolio", "Work that is live and in use"], ["/pricing", "Prices you can read before you call"], ["/about", "Five founders, one team"], ["/download", "CoDesk for your Windows PC"],
  ["/contact", "What should we build for you?"], ["/career", "Learn by building things people use"], ["/locations", "On site in the East and Colombo, online everywhere else"], ...PLACES.map((p) => [`/locations/${p.slug}`, p.h1]),
  ...PAGES.map((p) => [`/${p.slug}`, p.h1]), ...CASES.map((c) => [`/portfolio/${c.slug}`, c.h1]),
  ["/blog", "Ask before you buy"], ...fullCategories.map(([id, n]) => [`/blog/category/${id}`, n]), ...POSTS.map((p) => [`/blog/${p.slug}`, p.title]),
  ["/privacy-policy", "Privacy policy"], ["/terms", "Terms of service"], ["/privacy-policy/ledger-lk", "Ledger LK privacy policy"], ["/privacy-policy/ledger-lk/account-deletion", "Delete your Ledger LK account"], ["/terms/ledger-lk", "Ledger LK terms and conditions"],
];
