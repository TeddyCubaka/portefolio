import { NextResponse } from "next/server";

export const runtime = "nodejs";

const recipient = "teddy@tcubaka.me";
const projectTypes = new Set(["", "Développement web", "Application mobile", "Backend & APIs", "Conseil & architecture", "Design & expérience utilisateur", "Autre idée"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const singleLine = /^[^\u0000-\u001f\u007f]+$/;

function respond(body: Record<string, unknown>, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return respond({ code: "INVALID_CONTENT_TYPE", message: "Le formulaire doit être transmis au format JSON." }, 415);
  let data: unknown;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > 24000) return respond({ code: "PAYLOAD_TOO_LARGE", message: "Votre message est trop long. Limitez-le à 5 000 caractères." }, 413);
    data = JSON.parse(raw);
  } catch { return respond({ code: "INVALID_JSON", message: "Le formulaire reçu est illisible. Veuillez réessayer." }, 400); }
  if (!data || typeof data !== "object" || Array.isArray(data)) return respond({ code: "INVALID_FORM", message: "Vérifiez les informations du formulaire." }, 400);

  const input = data as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const projectType = input.projectType === undefined ? "" : input.projectType;
  const fields: Record<string, string> = {};
  if (name.length < 2 || name.length > 100 || !singleLine.test(name)) fields.name = "Indiquez un nom de 2 à 100 caractères, sur une seule ligne.";
  if (email.length > 254 || !emailPattern.test(email) || !singleLine.test(email)) fields.email = "Indiquez une adresse email valide.";
  if (typeof projectType !== "string" || !projectTypes.has(projectType)) fields.projectType = "Choisissez un type de projet proposé, ou laissez ce champ vide.";
  if (message.length < 20 || message.length > 5000 || message.includes("\u0000")) fields.message = "Écrivez un message de 20 à 5 000 caractères, hors espaces de début et de fin.";
  if (Object.keys(fields).length) return respond({ code: "VALIDATION_ERROR", message: Object.values(fields).join(" "), fields }, 400);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) return respond({ code: "CONTACT_UNAVAILABLE", message: "Le relais d’envoi est indisponible. Votre message est prêt : ouvrez votre messagerie pour l’envoyer." }, 503);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [recipient], reply_to: email, subject: `Portfolio — ${projectType || "Prise de contact"} — ${name}`, text: `Nouveau message depuis le portfolio\n\nNom : ${name}\nEmail : ${email}\nProjet : ${projectType || "Non précisé"}\n\n${message}` }),
      signal: AbortSignal.timeout(12000),
    });
    const result: unknown = await response.json();
    if (!response.ok || !result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) return respond({ code: "CONTACT_SEND_FAILED", message: "Le relais n’a pas confirmé l’envoi. Votre message est conservé : vous pouvez réessayer ou utiliser votre messagerie." }, 502);
    return respond({ success: true, message: "Votre message a bien été transmis." }, 200);
  } catch (error) {
    const timeout = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    return respond({ code: timeout ? "CONTACT_TIMEOUT" : "CONTACT_SEND_FAILED", message: "L’envoi n’a pas pu être confirmé. Votre message est conservé : vous pouvez utiliser votre messagerie." }, timeout ? 504 : 502);
  }
}
