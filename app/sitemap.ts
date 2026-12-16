import type { MetadataRoute } from "next";
import { legalNav, mainNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...mainNav.map((n) => n.href), "/join", "/links", ...legalNav.map((n) => n.href)];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}` }));
}
