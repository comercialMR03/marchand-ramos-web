import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { ROUTES } from "@/lib/routes";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <p className="font-serif text-7xl lining-nums text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
        Página no encontrada
      </h1>
      <p className="mt-3 max-w-md text-white/70">
        La dirección que buscas no existe o se movió. Puedes volver al inicio o
        ver nuestras obras.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={ROUTES.home}
          className={`${buttonStyles.primaryOnDark} inline-flex px-6 py-3 text-sm tracking-wide`}
        >
          Ir al inicio
        </Link>
        <Link
          href={ROUTES.projects}
          className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
        >
          Ver proyectos
        </Link>
      </div>
    </main>
  );
}
