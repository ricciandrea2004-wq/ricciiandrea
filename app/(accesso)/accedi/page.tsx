import type { Metadata } from "next";
import Link from "next/link";
import MagicLinkForm from "@/components/MagicLinkForm";

export const metadata: Metadata = { title: "Accedi", robots: { index: false } };

export default function LoginPage() {
  return (
    <div className="auth-card ds-dialog">
      <div>
        <h1>Accedi a Competia</h1>
        <p className="muted small" style={{ marginTop: 6 }}>
          Ti mandiamo un link per entrare. Niente password da ricordare.
        </p>
      </div>
      <MagicLinkForm />
      <p className="small muted">
        Stai cercando le guide carriera?{" "}
        <Link href="/" className="link">
          Torna a Competia
        </Link>
      </p>
    </div>
  );
}
