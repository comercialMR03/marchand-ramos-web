"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      // escribe el número directo en el DOM: evita re-renderizar React en cada frame
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="blueprint relative mt-5 bg-navy-900">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-10 px-6 py-14 sm:px-10 md:grid-cols-4 lg:px-16">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`text-center ${i > 0 ? "md:border-l md:border-white/10" : ""}`}
          >
            <p className="font-display text-4xl font-extrabold text-accent sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
