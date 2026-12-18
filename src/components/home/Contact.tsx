"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ChevronDown, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { content, projectTypes, site } from "@/lib/site";
import { Reveal } from "@/components/ui";
import { buttonStyles } from "@/components/ui/button-styles";
import { sendContact } from "@/lib/actions/contact";

const inputCls =
  "w-full rounded-lg border border-transparent bg-[#f1f3f6] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-steel/70 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15";
const labelCls =
  "mb-2 block text-[11px] font-bold uppercase tracking-wider text-navy-900";

export default function Contact() {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  // Envía la solicitud al servidor (Resend); si falla, conserva lo escrito
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    startTransition(async () => {
      const { ok } = await sendContact(data);
      setStatus(ok ? "success" : "error");
      if (ok) form.reset();
    });
  }

  const items = [
    {
      icon: Phone,
      label: site.phone,
      href: `tel:${site.phoneHref}`,
    },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: site.address },
    { icon: Clock, label: site.hours },
  ];

  return (
    <section
      id="contacto"
      className="blueprint relative bg-navy-900 py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 hidden rounded-full bg-accent/10 blur-[120px] md:block" />

      <div className="relative mx-auto grid max-w-310 items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <Reveal>
          <h2 className="font-brand text-2xl uppercase leading-snug tracking-wide text-white sm:text-3xl lg:text-4xl">
            {content.contact.titleStart}{" "}
            <span className="text-accent">
              {content.contact.titleHighlight}
            </span>
            {content.contact.titleEnd}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            {content.contact.text}
          </p>
          <ul className="mt-10 space-y-5">
            {items.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-accent ring-1 ring-white/10">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                {href ? (
                  <a
                    href={href}
                    className="text-white/90 transition hover:text-accent"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-white/90">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-7 shadow-2xl shadow-black/30 sm:p-9"
          >
            {/* Campo trampa para bots: oculto para las personas */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>
                  {content.contact.form.name}
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder={content.contact.form.namePlaceholder}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="phone" className={labelCls}>
                  {content.contact.form.phone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder={content.contact.form.phonePlaceholder}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="email" className={labelCls}>
                {content.contact.form.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder={content.contact.form.emailPlaceholder}
                className={inputCls}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="type" className={labelCls}>
                {content.contact.form.type}
              </label>
              <div className="relative">
                <select
                  id="type"
                  name="type"
                  className={`${inputCls} appearance-none pr-10`}
                >
                  {projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={labelCls}>
                {content.contact.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder={content.contact.form.messagePlaceholder}
                className={`${inputCls} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className={`${buttonStyles.primary} mt-7 inline-flex w-full gap-2 px-6 py-3.5 text-[10px] tracking-wide disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:min-w-56`}
            >
              {pending ? content.contact.form.sending : content.contact.form.button}
              <Send className="h-4 w-4" />
            </button>
            {status !== "idle" && (
              <p
                className={`mt-4 text-sm font-medium ${
                  status === "success" ? "text-accent-600" : "text-red-600"
                }`}
                role="status"
              >
                {status === "success"
                  ? content.contact.form.success
                  : content.contact.form.error}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
