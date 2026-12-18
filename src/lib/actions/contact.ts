"use server";

import { Resend } from "resend";
import { content, projectTypes, site } from "@/lib/site";

export type ContactResult = { ok: boolean };

// Lee un campo de texto del formulario, sin espacios a los lados
const field = (data: FormData, key: string) =>
  String(data.get(key) ?? "").trim();

/** Envía la solicitud de cotización al correo de la empresa (corre solo en el servidor). */
export async function sendContact(data: FormData): Promise<ContactResult> {
  // Campo trampa: los bots lo llenan, las personas no lo ven
  if (field(data, "website")) return { ok: true };

  const name = field(data, "name");
  const phone = field(data, "phone");
  const email = field(data, "email");
  const type = field(data, "type");
  const message = field(data, "message");

  // Validación en el servidor (nunca confiar solo en el navegador)
  const valid =
    name.length >= 2 &&
    name.length <= 100 &&
    /^[0-9+\s()-]{6,20}$/.test(phone) &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    (projectTypes as readonly string[]).includes(type) &&
    message.length >= 5 &&
    message.length <= 2000;
  if (!valid) return { ok: false };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Falta RESEND_API_KEY");
    return { ok: false };
  }

  const { error } = await new Resend(apiKey).emails.send({
    from: site.mailFrom,
    to: process.env.CONTACT_TO || site.email,
    // Al responder el correo, la respuesta va directo al cliente
    replyTo: email,
    subject: `Solicitud de cotización - ${type}`,
    text: [
      content.contact.emailIntro,
      "",
      `Nombre: ${name}`,
      `Teléfono: ${phone}`,
      `Correo: ${email}`,
      `Tipo de proyecto: ${type}`,
      "",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend:", error);
    return { ok: false };
  }
  return { ok: true };
}
