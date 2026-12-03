"use server";

import { headers } from "next/headers";
import { siteContent } from "@/lib/content";
import { withinRateLimit } from "@/lib/rate-limit";

export type ContactState = { ok: true } | { error: string } | null;

const FALLBACK = `Please email ${siteContent.contact.email} instead.`;

function text(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? "").trim().slice(0, max);
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Hidden field that people never fill in; bots do.
  if (text(formData, "website", 200)) return { ok: true };

  const name = oneLine(text(formData, "name", 120));
  const email = oneLine(text(formData, "email", 200));
  const phone = oneLine(text(formData, "phone", 40));
  const message = text(formData, "message", 4000);

  if (name.length < 2) return { error: "Enter your name." };
  if (!email.includes("@") || !email.includes(".")) return { error: "Enter a valid email address." };
  if (message.length < 5) return { error: "Write a short message." };

  const headerList = await headers();
  const address = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!withinRateLimit(`contact:${address.slice(0, 80)}`, 5, 10 * 60 * 1000)) {
    return { error: "Try again shortly." };
  }

  const key = process.env.AUTH_RESEND_KEY?.trim();
  const from = process.env.AUTH_EMAIL_FROM?.trim();
  if (!key || !from) return { error: `We could not take that online just now. ${FALLBACK}` };

  const lines = [`Name: ${name}`, `Email: ${email}`];
  if (phone) lines.push(`Phone: ${phone}`);
  lines.push("", message);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: siteContent.contact.email,
        reply_to: email,
        subject: `GCAO website message from ${name}`,
        text: lines.join("\n"),
      }),
    });
    if (!response.ok) return { error: `We could not send that just now. ${FALLBACK}` };
  } catch {
    return { error: `We could not send that just now. ${FALLBACK}` };
  }

  return { ok: true };
}
