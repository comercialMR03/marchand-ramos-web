"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { content, navLinks, site } from "@/lib/site";
import { buttonStyles } from "@/components/ui/button-styles";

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
    // Arriba: transparente sobre el hero. Al bajar (o con el menú abierto): navy translúcido.
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-white/5 bg-navy-950/95 shadow-lg shadow-navy-950/20 md:bg-navy-950/85 md:backdrop-blur-xl"
          : "border-white/10 bg-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-310 items-center justify-between px-6 transition-[padding] duration-300 sm:px-10 lg:px-16 ${
          scrolled ? "py-3" : "py-5 sm:py-6"
        }`}
      >
        <a
          href={to("#inicio")}
          className="shrink-0"
          aria-label={content.nav.home}
        >
          <Image
            src="/logos/logo-horizontal-white.webp"
            alt={site.legalName}
            width={1200}
            height={196}
            preload
            className="h-8 w-auto sm:h-9"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={to(l.href)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active === l.href
                    ? "text-white"
                    : "text-white/70 hover:text-white"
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
          className={`${buttonStyles.primaryOnDark} hidden px-5 py-2.5 text-[10px] tracking-wide md:inline-flex`}
        >
          {content.nav.cta}
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white md:hidden"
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
            className="mx-3 mb-3 rounded-2xl border border-white/10 bg-navy-900 p-3 shadow-xl sm:mx-8 md:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={to(l.href)}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-medium ${
                  active === l.href ? "bg-white/10 text-white" : "text-white/70"
                }`}
              >
                {l.label}
              </a>
            ))}
            <a
              href={to("#contacto")}
              onClick={() => setOpen(false)}
              className={`${buttonStyles.primaryOnDark} mt-2 flex w-full px-4 py-3 text-[10px] tracking-wide`}
            >
              {content.nav.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
