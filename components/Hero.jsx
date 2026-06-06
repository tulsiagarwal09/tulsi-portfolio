"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.33, 1, 0.68, 1];

const stack = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const lineV = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};
const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: d } }),
};

// Quick-fact badges per hoverable line (by index).
const FACTS = [
  ["Scaling Organizations", "US & Europe GTM", "₹1.8Cr ARR Vertical"],
  ["Investor Relationships", "ESOP Frameworks", "CEO's Office Operations"],
  ["40% Ops Cost Reduction", "Multi-Model Stacks"],
];

// Scattered placements relative to the word box (long line uses the first two,
// which stay left-anchored so nothing runs off the right edge).
const POSITIONS = [
  { left: "-1%", top: "-3.2rem" },
  { left: "40%", top: "-4.8rem" },
  { left: "70%", top: "-2.8rem" },
];

function Line({ index, color, facts, hoveredIndex, setHoveredIndex, children }) {
  const interactive = Array.isArray(facts);
  const dim = hoveredIndex !== null && hoveredIndex !== index;
  const isHovered = hoveredIndex === index;

  return (
    <motion.span variants={lineV} className="block">
      <motion.span
        onMouseEnter={interactive ? () => setHoveredIndex(index) : undefined}
        onMouseLeave={interactive ? () => setHoveredIndex(null) : undefined}
        animate={{ filter: dim ? "blur(6px)" : "blur(0px)", opacity: dim ? 0.2 : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ zIndex: isHovered ? 30 : 1 }}
        className={`relative inline-block whitespace-nowrap ${color}`}
      >
        {children}
        <AnimatePresence>
          {isHovered &&
            facts.map((text, i) => {
              const p = POSITIONS[i];
              return (
                <motion.span
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.3, ease: EASE, delay: i * 0.05 }}
                  style={{ left: p.left, top: p.top }}
                  className="pointer-events-none absolute z-50 whitespace-nowrap rounded-full border border-stone-200 bg-white px-3.5 py-1.5 font-sans text-xs font-semibold uppercase leading-none tracking-widest text-stone-800"
                >
                  {text}
                </motion.span>
              );
            })}
        </AnimatePresence>
      </motion.span>
    </motion.span>
  );
}

export default function Hero() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const shared = { hoveredIndex, setHoveredIndex };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Massive stacked typographic identity */}
        <motion.h1
          variants={stack}
          initial="hidden"
          animate="show"
          className="font-serif font-extrabold leading-[0.85] tracking-tighter text-[clamp(1.75rem,9vw,9rem)]"
        >
          <Line index={0} color="text-stone-800" facts={FACTS[0]} {...shared}>
            SCALE.
          </Line>
          <Line index={1} color="text-stone-800" facts={FACTS[1]} {...shared}>
            STRATEGY.
          </Line>
          <Line index={2} color="text-camel" facts={FACTS[2]} {...shared}>
            AI TRANSFORMATION.
          </Line>
        </motion.h1>

        {/* Sub-statement */}
        <motion.p
          variants={fade}
          initial="hidden"
          animate="show"
          custom={0.6}
          className="mt-10 max-w-2xl text-base font-light leading-relaxed text-stone-600 sm:mt-12 sm:text-lg"
        >
          I architect the operational engines that allow high-growth startups
          to scale. By blending first-principles strategy with AI-driven
          workflow transformation, I turn complex executive visions into
          tangible, revenue-generating reality.
        </motion.p>
      </div>

      {/* Bouncing scroll cue — bottom left */}
      <motion.a
        href="#impact"
        variants={fade}
        initial="hidden"
        animate="show"
        custom={1}
        className="group absolute bottom-8 left-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-stone-500 transition-colors hover:text-camel sm:left-8"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="text-sm"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
