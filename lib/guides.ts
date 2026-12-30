import guidesJson from "@/content/guides.json";

export type GuideCategory = "carriera" | "finanza" | "economia";

export type Guide = {
  slug: string;
  cat: GuideCategory;
  title: string;
  lead: string;
  steps: string[];
};

export const CATEGORY_LABELS: Record<GuideCategory, string> = {
  carriera: "Carriera",
  finanza: "Finanza personale",
  economia: "Economia",
};

export const CATEGORY_ORDER: GuideCategory[] = ["carriera", "finanza", "economia"];

export const guides = guidesJson as Guide[];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function guidesByCategory(cat: GuideCategory): Guide[] {
  return guides.filter((g) => g.cat === cat);
}

export function relatedGuides(guide: Guide, limit = 3): Guide[] {
  return guidesByCategory(guide.cat).filter((g) => g.slug !== guide.slug).slice(0, limit);
}
