import type { Metadata } from "next";
import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import { PageHero } from "@/components/Marketing";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  guides,
  guidesByCategory,
  type GuideCategory,
} from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guide",
  description: "Guide pratiche Competia su carriera, finanza personale ed economia di base.",
};

function isHub(value: string | undefined): value is GuideCategory {
  return value === "carriera" || value === "finanza" || value === "economia";
}

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ hub?: string }>;
}) {
  const { hub: raw } = await searchParams;
  const hub = isHub(raw) ? raw : undefined;
  const list = hub ? guidesByCategory(hub) : guides;

  return (
    <>
      <PageHero
        eyebrow="Guide"
        title={hub ? CATEGORY_LABELS[hub] : "Tutte le guide"}
        lead="Ogni guida si legge in pochi minuti e si applica subito: passi numerati, niente filler."
      />
      <section className="section section--border">
        <div className="container">
          <div className="filter-tabs" role="tablist" aria-label="Filtra per hub">
            <Link href="/guide" data-active={!hub}>
              Tutte
            </Link>
            {CATEGORY_ORDER.map((cat) => (
              <Link key={cat} href={`/guide?hub=${cat}`} data-active={hub === cat}>
                {CATEGORY_LABELS[cat]}
              </Link>
            ))}
          </div>
          <div className="guide-grid">
            {list.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
