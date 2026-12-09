// Lead magnet Competia (checklist carriera): Supabase + Resend.
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONFIRMATION_TEXT = [
  "Ciao,",
  "",
  "grazie per aver chiesto la checklist Competia «Primi 7 giorni di carriera».",
  "La trovi subito su https://www.competia.work/checklist e nella pagina di ringraziamento dopo l'iscrizione.",
  "",
  "Nei prossimi giorni ti manderemo spunti brevi sulle guide (CV, colloquio, soldi).",
  "Se non sei stato tu, ignora pure questa email.",
  "",
  "Andrea Ricci · Competia",
  "https://www.competia.work",
].join("\n");

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Richiesta non valida.", 400);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return fail("Inserisci un'email valida.", 400);
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!supabaseUrl || !supabaseKey || !resendKey || !from) {
    return fail("Servizio non configurato. Riprova più tardi.", 500);
  }

  const cap = await fetch(`${supabaseUrl}/rest/v1/rpc/access_request_allowed`, {
    method: "POST",
    headers: { apikey: supabaseKey, "Content-Type": "application/json" },
    body: "{}",
    cache: "no-store",
  });
  if (!cap.ok) {
    return fail("Servizio non disponibile. Riprova più tardi.", 502);
  }
  if ((await cap.json()) !== true) {
    return fail("Troppe richieste in poco tempo. Riprova tra un'ora.", 429);
  }

  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "La tua checklist Competia — primi 7 giorni",
      text: CONFIRMATION_TEXT,
    }),
    cache: "no-store",
  });
  if (!mail.ok) {
    return fail("Non siamo riusciti a inviare la conferma. Riprova tra poco.", 502);
  }

  const insert = await fetch(`${supabaseUrl}/rest/v1/rpc/request_access`, {
    method: "POST",
    headers: {
      apikey: supabaseKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_email: email }),
    cache: "no-store",
  });
  if (!insert.ok) {
    return fail("Non siamo riusciti a salvare la richiesta. Riprova tra poco.", 502);
  }

  return NextResponse.json({ ok: true });
}
