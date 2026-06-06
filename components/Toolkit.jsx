"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const CATEGORIES = ["Leadership & Vision", "AI & Product Stack", "Ops, Data & Tools"];

const rows = [
  {
    mandate: "Scaling Organizations",
    cells: [
      ["OKR Design", "ESOP Design", "Org Scaling"],
      ["AI Agent Architecture", "Claude Code / Cursor", "AI Workflow Integration"],
      ["Cross-Functional Delivery", "Executive Stakeholder Management", "Conflict Resolution"],
    ],
  },
  {
    mandate: "Strategy",
    cells: [
      ["Investor Relations", "GTM Strategy", "Pricing Architecture", "International Expansion"],
      ["Multi-Model LLM Stacks", "RISEN Framework", "Nano Banana"],
      ["Cohort & Funnel Analysis", "Power BI & Advanced Excel", "Market Expansion Data"],
    ],
  },
  {
    mandate: "Operational Velocity",
    cells: [
      ["First-Principles Thinking", "Product Roadmapping", "Feature Adoption"],
      ["Prompt Engineering", "Copilot Tooling", "ChatGPT / Gemini Advanced"],
      ["Agile / BRD", "Automated Dashboarding", "Jira / Confluence"],
    ],
  },
];

const CHARCOAL = "#292524"; // stone-800
const TAUPE = "#78716c"; // stone-500
const CAMEL = "#D4A373";
const T = { duration: 0.4, ease: [0.33, 1, 0.68, 1] };
const GRID = "md:grid md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-x-8";

function MatrixRow({ row, index, hoveredRow, setHoveredRow }) {
  const isHovered = hoveredRow === index;
  const isDimmed = hoveredRow !== null && !isHovered;

  const mandateColor = isDimmed ? TAUPE : CHARCOAL;
  const skillColor = isHovered ? CAMEL : isDimmed ? TAUPE : CHARCOAL;
  const skillX = isHovered ? 4 : 0;

  return (
    <motion.div
      onMouseEnter={() => setHoveredRow(index)}
      onMouseLeave={() => setHoveredRow(null)}
      animate={{ opacity: isDimmed ? 0.4 : 1 }}
      transition={T}
      className={`grid grid-cols-1 gap-y-6 border-b border-stone-200 py-8 md:items-baseline md:py-10 ${GRID}`}
    >
      {/* Business mandate */}
      <motion.h3
        animate={{ color: mandateColor }}
        transition={T}
        className="font-serif text-xl font-bold uppercase leading-tight tracking-tightish md:text-3xl"
      >
        {row.mandate}
      </motion.h3>

      {/* Skill category cells */}
      {row.cells.map((cell, ci) => (
        <div key={ci} className="flex flex-col gap-2">
          {/* inline category label (mobile only — desktop uses the header row) */}
          <span className="text-xs font-semibold uppercase tracking-widest text-stone-400 md:hidden">
            {CATEGORIES[ci]}
          </span>
          {cell.map((skill) => (
            <motion.span
              key={skill}
              animate={{ color: skillColor, x: skillX }}
              transition={T}
              className="font-sans text-sm font-medium md:text-base"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      ))}
    </motion.div>
  );
}

export default function Toolkit() {
  const [hoveredRow, setHoveredRow] = useState(null);

  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-executive text-camel">
            The Toolkit
          </p>
          <h2 className="mt-4 font-serif text-4xl font-extrabold leading-tight tracking-tightish text-stone-800 sm:text-5xl">
            The Capability Matrix.
          </h2>
          <p className="mt-4 max-w-xl font-light text-stone-500">
            Not a list of tools, a map of which capabilities I deploy against
            each business mandate. Hover a mandate.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14">
            {/* Column headers (desktop) */}
            <div className={`hidden pb-6 ${GRID}`}>
              <span />
              {CATEGORIES.map((c) => (
                <span
                  key={c}
                  className="text-xs font-semibold uppercase tracking-widest text-stone-400"
                >
                  {c}
                </span>
              ))}
            </div>

            {/* Matrix rows */}
            <div className="border-t border-stone-200">
              {rows.map((row, i) => (
                <MatrixRow
                  key={row.mandate}
                  row={row}
                  index={i}
                  hoveredRow={hoveredRow}
                  setHoveredRow={setHoveredRow}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
