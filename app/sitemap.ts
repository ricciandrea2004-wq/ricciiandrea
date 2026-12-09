import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";

const base = "https://www.competia.work";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/percorso", priority: 0.9 },
  { path: "/guide", priority: 0.9 },
  { path: "/risorse", priority: 0.7 },
  { path: "/percorsi", priority: 0.7 },
  { path: "/chi-siamo", priority: 0.8 },
  { path: "/inizia", priority: 0.95 },
  { path: "/checklist", priority: 0.6 },
  { path: "/contatti", priority: 0.5 },
  { path: "/legale/privacy", priority: 0.2 },
  { path: "/legale/cookie", priority: 0.2 },
  { path: "/legale/termini", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-03-26");
  const staticUrls = pages.map((p) => ({
    url: `${base}${p.path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: p.priority,
  }));
  const guideUrls = guides.map((g) => ({
    url: `${base}/guide/${g.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));
  return [...staticUrls, ...guideUrls];
}
