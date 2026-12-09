import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/Marketing";
import { CATEGORY_LABELS, getGuide, guides, relatedGuides } from "@/lib/guides";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guida" };
  return { title: guide.title, description: guide.lead };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const related = relatedGuides(guide);

  return (
    <>
      <PageHero eyebrow={CATEGORY_LABELS[guide.cat]} title={guide.title} lead={guide.lead}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {" / "}
          <Link href={`/guide?hub=${guide.cat}`}>{CATEGORY_LABELS[guide.cat]}</Link>
        </nav>
      </PageHero>

      <section className="section section--border">
        <div className="container" style={{ maxWidth: 720 }}>
          <h2>Passi da seguire</h2>
          <ol className="steps-list">
            {guide.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {related.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <h2>Continua con</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/guide/${r.slug}`}>{r.title}</Link>
                  </li>
                ))}
              </ul>
              <Link href="/guide" className="btn btn-secondary" style={{ marginTop: 16 }}>
                Tutte le guide
              </Link>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
