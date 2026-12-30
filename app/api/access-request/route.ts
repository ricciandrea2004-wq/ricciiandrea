// Lead magnet Competia (checklist carriera): Supabase + Resend.
import { createHash } from "node:crypto";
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

/** POST JSON. A network error or a timeout becomes null, so the caller always answers with a clear message. */
async function postJson(url: string, headers: Record<string, string>, body: unknown): Promise<Response | null> {
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    console.error("[access-request]", new URL(url).pathname, err instanceof Error ? err.name : err);
    return null;
  }
}

/** True when the address is stored: just now, or already there (Postgres 23505, unique violation). */
async function isSaved(res: Response | null): Promise<boolean> {
  if (!res) return false;
  if (res.ok) return true;
  const error = (await res.json().catch(() => null)) as { code?: unknown } | null;
  return error?.code === "23505";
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

  const rpc = `${supabaseUrl}/rest/v1/rpc`;
  const cap = await postJson(`${rpc}/access_request_allowed`, { apikey: supabaseKey }, {});
  if (!cap?.ok) {
    return fail("Servizio non disponibile. Riprova più tardi.", 502);
  }
  if ((await cap.json().catch(() => null)) !== true) {
    return fail("Troppe richieste in poco tempo. Riprova tra un'ora.", 429);
  }

  // Save first: without a stored signup no email goes out.
  if (!(await isSaved(await postJson(`${rpc}/request_access`, { apikey: supabaseKey }, { p_email: email })))) {
    return fail("Non siamo riusciti a salvare la richiesta e non ti abbiamo scritto. Riprova tra poco.", 502);
  }

  // Resend sends the same key once in 24 h, so a retry after a lost answer does not write twice.
  // The key covers the whole message: Resend rejects a known key with a different body.
  const message = { from, to: [email], subject: "La tua checklist Competia — primi 7 giorni", text: CONFIRMATION_TEXT };
  const mail = await postJson(
    "https://api.resend.com/emails",
    {
      Authorization: `Bearer ${resendKey}`,
      "Idempotency-Key": `checklist/${createHash("sha256").update(JSON.stringify(message)).digest("hex")}`,
    },
    message,
  );
  if (!mail?.ok) {
    return fail(
      "La tua iscrizione è salvata, ma non siamo riusciti a inviarti l'email. Riprova tra poco: intanto trovi la checklist su www.competia.work/checklist.",
      502,
    );
  }

  return NextResponse.json({ ok: true });
}
