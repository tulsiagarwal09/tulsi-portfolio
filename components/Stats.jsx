"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";

/* Odometer count-up: eases from 0 to `value` when activated. */
function useCountUp(value, decimals, active, duration = 2000) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // easeOutExpo
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value, duration]);

  return display.toFixed(decimals);
}

function StatNumber({ prefix = "", value, decimals = 0, suffix = "", active }) {
  const shown = useCountUp(value, decimals, active);
  return (
    <span>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

const stats = [
  {
    render: (active) => (
      <StatNumber prefix="₹" value={1.8} decimals={1} suffix="Cr" active={active} />
    ),
    label: "ARR",
    desc:
      "Scaled a net-new content-monetization vertical, contributing 14% to total company revenue.",
  },
  {
    render: (active) => <StatNumber value={10} suffix="+" active={active} />,
    label: "Investor Engagements",
    desc:
      "Architected the value narrative for Series A positioning across the cap table.",
  },
  {
    render: (active) => (
      <span className="inline-flex items-baseline gap-1.5">
        <StatNumber value={70} suffix="%" active={active} />
        <span className="text-2xl font-light text-stone-300">&amp;</span>
        <StatNumber value={40} suffix="%" active={active} />
      </span>
    ),
    label: "Automate / Cost ↓",
    desc:
      "Automated 70% of processing workflows, driving a 40% reduction in operational costs.",
  },
  {
    render: (active) => <StatNumber prefix="₹" value={60} suffix="L" active={active} />,
    label: "Net-New Intl. Revenue",
    desc:
      "Established the company's first repeatable outbound conversion cycle across the US & Europe.",
  },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" ref={ref} className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-executive text-camel">
            Numbers That Matter
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tightish text-stone-800 sm:text-5xl">
            Outcomes, not activity.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={
                inView
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : {}
              }
              transition={{
                duration: 0.9,
                delay: i * 0.2, // cascade left → right
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="group relative rounded-2xl border border-stone-200 bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-soft-md"
            >
              <div className="font-serif text-4xl font-extrabold tracking-tightish text-camel sm:text-5xl">
                {s.render(inView)}
              </div>
              <div className="mt-3 text-sm font-semibold uppercase tracking-wide text-stone-800">
                {s.label}
              </div>
              <p className="mt-4 text-sm font-light leading-relaxed text-stone-500">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
