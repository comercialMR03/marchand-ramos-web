import Image from "next/image";
import Link from "next/link";
import { content, navLinks, services, site } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/icons";

export default function Footer() {
  const socials = [
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ];

  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-310 gap-12 px-6 pb-10 pt-16 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-16">
        <div>
          <Image
            src="/logo-horizontal-white.png"
            alt="Marchand Ramos Contratistas Generales"
            width={1480}
            height={644}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            {content.footer.description}
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/70 ring-1 ring-white/10 transition hover:bg-accent hover:text-navy-950"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
            {content.footer.servicesTitle}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            {services.map((s) => (
              <li key={s.n}>
                <Link
                  href="/#servicios"
                  className="transition hover:text-accent"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
            {content.footer.companyTitle}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            {navLinks.slice(1).map((l) => (
              <li key={l.href}>
                <Link
                  href={`/${l.href}`}
                  className="transition hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
            {content.footer.contactTitle}
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-310 px-6 py-6 text-center text-xs text-white/40 sm:px-10 lg:px-16">
          © {site.year} {site.legalName}. {content.footer.rights}
        </p>
      </div>
    </footer>
  );
}
