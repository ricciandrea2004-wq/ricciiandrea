import Link from "next/link";
import { CATEGORY_LABELS, type Guide } from "@/lib/guides";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="guide-card reveal">
      <span className={`guide-tag guide-tag--${guide.cat}`}>{CATEGORY_LABELS[guide.cat]}</span>
      <h3>
        <Link href={`/guide/${guide.slug}`}>{guide.title}</Link>
      </h3>
      <p className="lead">{guide.lead}</p>
    </article>
  );
}
