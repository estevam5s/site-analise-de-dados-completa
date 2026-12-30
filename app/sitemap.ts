import type { MetadataRoute } from "next";
import { MENU, SITE } from "@/lib/c/site"; import { AULAS } from "@/lib/c/aulas"; import { LEGAL } from "@/lib/legal";
export default function sitemap(): MetadataRoute.Sitemap { return [...MENU.map((m) => m[1]), ...AULAS.map((a) => `/aprender/${a.id}`), "/legal", ...Object.keys(LEGAL).map((k) => `/legal/${k}`)].map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}`, lastModified: "2026-12-30", priority: p === "/" ? 1 : p.startsWith("/legal") ? 0.3 : 0.7 })); }
