"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

// Card face = banner image (title baked into artwork) + teaser.
// Expanded = "Executive Briefing": hero metric + summary + execution grid.
const cards = [
  {
    id: "narrative",
    teaser: "Investor relations, ESOP design & internal communication",
    image: "/scaling-the-narrative.png",
    brief: "Series A Narrative & ESOP Rollout",
    metric: "20%",
    metricLabel: "Retention Lift",
    summary:
      "Scaled the organizational culture and secured board-level positioning by architecting a data-backed fundraising narrative for 10+ investor engagements.",
    execution: [
      {
        header: "Investor Relations",
        body: "Partnered directly with CXOs to construct strategic fundraising collaterals, clearly defining product-market fit and unit economics for Series A positioning.",
      },
      {
        header: "Org Scaling",
        body: "Drafted and executed the company-wide ESOP policy from the ground up, establishing an ownership culture critical for growth-stage talent retention.",
      },
    ],
  },
  {
    id: "globe",
    teaser: "US & Europe GTM, built from scratch",
    image: "/global-footprint.png",
    brief: "US & Europe Expansion Architecture",
    metric: "₹60L",
    metricLabel: "Global Rev",
    summary:
      "Scaled the company's geographic footprint by establishing its first repeatable, international enterprise outbound engine.",
    execution: [
      {
        header: "GTM Strategy",
        body: "Architected the global Ideal Customer Profile (ICP) and dynamic pricing architecture to compete in US and European markets.",
      },
      {
        header: "Execution",
        body: "Drove targeted executive outreach via Sales Navigator, moving the organization beyond domestic reliance and securing initial international enterprise pilots.",
      },
    ],
  },
  {
    id: "alchemy",
    teaser: "Digital transformation & real-time KPI intelligence",
    image: "/operational-alchemy.png",
    brief: "Core Operations Digital Transformation",
    metric: "40%",
    metricLabel: "Cost Drop",
    summary:
      "Spearheaded a company-wide operational overhaul that eliminated severe scaling bottlenecks and provided real-time intelligence to the CXO suite and investors.",
    execution: [
      {
        header: "Automation",
        body: "Automated 70% of manual processing workflows, effectively slashing operational overhead by ~₹80 Lakh annually.",
      },
      {
        header: "Leadership Visibility",
        body: "Deployed automated Power BI KPI dashboards, elevating organizational decision-making from a weekly lag to real-time financial tracking.",
      },
    ],
  },
  {
    id: "ai",
    teaser: "Prompt engineering → ₹1.8Cr ARR",
    image: "/ai-revenue-engine.png",
    brief: "AI Revenue Workflow Integration",
    metric: "₹1.8Cr",
    metricLabel: "ARR",
    summary:
      "Productized and scaled an experimental AI workflow into a core enterprise business unit, capturing 14% of the organization's total revenue.",
    execution: [
      {
        header: "System Architecture",
        body: "Leveraged advanced prompt engineering and multi-model stacks to build a high-fidelity AI+Human execution engine capable of enterprise-level scale.",
      },
      {
        header: "Cross-Functional Alignment",
        body: "Partnered with engineering leadership to platform the solution, creating scalable SOPs that supported rapid GTM deployment and client adoption.",
      },
    ],
  },
];

export default function Contributions() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const activeCard = cards.find((c) => c.id === active);

  return (
    <section className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-executive text-camel">
            Core Contributions
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tightish text-stone-800 sm:text-5xl">
            Four bets. Four step-changes.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal key={card.id} delay={i * 0.1}>
              <motion.button
                layoutId={`card-${card.id}`}
                onClick={() => setActive(card.id)}
                whileHover={{ y: -5 }}
                aria-label={`Open case study: ${card.brief}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-soft transition-shadow duration-500 hover:border-camel/40 hover:shadow-soft-lg"
              >
                {/* Banner image (title baked into artwork) */}
                <motion.div layoutId={`media-${card.id}`} className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.brief}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105"
                  />
                  {/* Subtle veil eases back on hover to reveal the image */}
                  <span className="pointer-events-none absolute inset-0 bg-stone-900/10 transition-opacity duration-[600ms] ease-out group-hover:opacity-0" />
                </motion.div>

                {/* Footer bar */}
                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <p className="text-sm font-light text-stone-600">{card.teaser}</p>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-camel transition-all group-hover:gap-2.5">
                    Read more
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Executive Briefing modal */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-4 py-10 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="fixed inset-0 bg-stone-50/80 backdrop-blur-md"
              onClick={() => setActive(null)}
            />
            <motion.div
              layoutId={`card-${activeCard.id}`}
              className="relative z-10 my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft-lg"
            >
              <button
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white/80 text-stone-500 backdrop-blur transition hover:border-camel/50 hover:text-camel"
              >
                ✕
              </button>

              {/* Banner image */}
              <motion.div layoutId={`media-${activeCard.id}`} className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={activeCard.image}
                  alt={activeCard.brief}
                  fill
                  sizes="(max-width: 768px) 100vw, 48rem"
                  className="object-cover"
                  priority
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white to-transparent" />
              </motion.div>

              {/* Briefing body */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="bg-white px-8 pb-10 pt-2 md:p-12 md:pt-4"
              >
                <p className="text-xs font-semibold uppercase tracking-executive text-camel">
                  {activeCard.brief}
                </p>

                {/* Hero metric + executive summary */}
                <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
                  <div>
                    <div className="font-serif text-5xl font-bold leading-none text-camel md:text-6xl">
                      {activeCard.metric}
                    </div>
                    <div className="mt-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
                      {activeCard.metricLabel}
                    </div>
                  </div>
                  <p className="font-serif text-lg leading-relaxed text-stone-800 md:text-xl">
                    {activeCard.summary}
                  </p>
                </div>

                {/* Divider */}
                <div className="my-8 h-px w-full bg-stone-200 md:my-10" />

                {/* Strategic execution grid */}
                <div className="grid gap-8 sm:grid-cols-2 md:gap-10">
                  {activeCard.execution.map((item) => (
                    <div key={item.header}>
                      <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-stone-400">
                        {item.header}
                      </h4>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-stone-600 md:text-base">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
