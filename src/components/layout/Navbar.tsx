"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { content, navLinks } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const to = (h: string) => (pathname === "/" ? h : `/${h}`);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(
    pathname.startsWith("/proyectos") ? "#proyectos" : "#inicio",
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // Bloquea el scroll de la página mientras el menú está abierto
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-5 sm:px-8 sm:pt-8">
      <nav
        className={`mx-auto flex max-w-310 items-center justify-between rounded-2xl border px-4 py-2 transition-[background-color,box-shadow,border-color] duration-300 sm:px-6 md:backdrop-blur-xl ${
          scrolled
            ? "border-white/70 bg-white shadow-lg shadow-navy-900/10 md:bg-white/95"
            : "border-white/60 bg-white shadow-xl shadow-navy-950/20 md:bg-white/90"
        }`}
      >
        <a
          href={to("#inicio")}
          className="shrink-0"
          aria-label="Marchand Ramos - Inicio"
        >
          <Image
            src="/logo-horizontal.png"
            alt="Marchand Ramos Contratistas Generales"
            width={1480}
            height={644}
            preload
            className="h-12 w-auto sm:h-14"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={to(l.href)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active === l.href
                    ? "text-brand"
                    : "text-steel hover:text-brand"
                }`}
              >
                {l.label}
                {active === l.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={to("#contacto")}
          className="btn-gradient hidden rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-125 md:inline-block"
        >
          {content.nav.cta}
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-brand md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 bg-navy-950/60 md:hidden"
          />
        )}
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-310 rounded-2xl border border-white/60 bg-white p-3 shadow-xl md:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={to(l.href)}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-medium ${
                  active === l.href ? "bg-mist text-brand" : "text-steel"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={to("#contacto")}
              onClick={() => setOpen(false)}
              className="btn-gradient mt-2 block rounded-lg px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
            >
              {content.nav.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
