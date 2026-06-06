"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal";

// Reverse-chronological journey — most recent venture first.
const items = [
  {
    company: "The Cozy Whisk",
    role: "Founder & Operator",
    tagline: "The zero-to-one execution bias.",
    body: "Strategy is just theory until it ships. Built a thriving home bakery brand from scratch, capturing and fulfilling 200+ orders in just 60 days. I build, and I deliver.",
    logo: "/logo-cozy-whisk.jpg",
  },
  {
    company: "ODN Digital Services",
    role: "Senior Program Manager, CEO's Office",
    tagline: "Operating as the strategic engine for a Series A growth stage.",
    body: "Architected a ₹1.8Cr net-new ARR AI revenue stream, managed 10+ executive investor engagements, and rolled out the company's ESOP framework. Transformed executive vision into ruthless, automated operational reality.",
    logo: "/logo-odn.png",
  },
  {
    company: "AuthBridge",
    role: "Enterprise Portfolio Manager",
    tagline: "Flawless execution at the enterprise level.",
    body: "Managed a high-stakes ₹1Cr portfolio for Big 4 and BFSI clients. Delivered zero-defect go-lives across 11 major accounts and systematically expanded portfolio wallet share by 6% through strategic cross-selling.",
    logo: "/logo-authbridge.jpg",
  },
  {
    company: "Make A Difference (MAD)",
    role: "Operations Lead & Shelter Support",
    tagline: "Leading with empathy; scaling through community.",
    body: "Mobilized and led a 300+ volunteer workforce across Delhi. Managed crisis-recovery by successfully re-onboarding shelters post-COVID and spearheaded annual operations for 1,000+ vulnerable children. Proof of execution at scale.",
    logo: "/logo-mad.png",
  },
  {
    company: "IIT Jodhpur",
    role: "MBA, Marketing & Operations",
    tagline: "Forging an analytical and operational foundation.",
    body: "Graduated in the top 20% of the cohort, blending rigorous data-driven frameworks with high-level strategic marketing at a premier institution.",
    logo: "/logo-iitj.png",
  },
];

const EASE = [0.33, 1, 0.68, 1];

// Logo node: muted + grayscale by default; comes alive (color, gold glow) when
// it reaches the center of the viewport. Scale is handled by a CSS hover so the
// Tailwind transform isn't overridden by Framer's inline transform.
function LogoNode({ src, alt }) {
  return (
    <motion.div
      initial={{ opacity: 0.55, filter: "grayscale(1)", boxShadow: "0 0 0px rgba(212,163,115,0)" }}
      whileInView={{
        opacity: 1,
        filter: "grayscale(0)",
        boxShadow: "0 10px 30px -8px rgba(212,163,115,0.5)",
      }}
      viewport={{ once: false, margin: "-45% 0px -45% 0px" }}
      transition={{ duration: 0.55, ease: EASE }}
      className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-stone-200 bg-white transition-transform duration-300 hover:scale-110 md:h-20 md:w-20"
    >
      <Image src={src} alt={alt} fill sizes="80px" className="absolute h-full w-full object-cover" />
    </motion.div>
  );
}

function TimelineRow({ item, index }) {
  const isLeft = index % 2 === 0;

  const card = (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`rounded-2xl border border-stone-200 bg-white/80 p-6 shadow-soft backdrop-blur-md sm:p-7 ${
        isLeft ? "md:text-right" : "md:text-left"
      }`}
    >
      <h3 className="text-xl font-semibold tracking-tightish text-stone-800">
        {item.company}
      </h3>
      <p className="mt-1 text-sm font-medium uppercase tracking-wide text-camel-dark">
        {item.role}
      </p>
      <p className="mt-3 font-light italic leading-relaxed text-stone-700">
        {item.tagline}
      </p>
      <p className="mt-2 font-light leading-relaxed text-stone-500">
        {item.body}
      </p>
    </motion.div>
  );

  return (
    <div className="relative md:grid md:grid-cols-2 md:items-center md:gap-x-16">
      {/* Node — on the line: left on mobile, center on desktop */}
      <div className="absolute left-5 top-7 z-10 -translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-y-1/2">
        <LogoNode src={item.logo} alt={`${item.company} logo`} />
      </div>

      {/* Card — left-aligned on mobile; alternating on desktop */}
      <div
        className={`pl-20 md:pl-0 ${
          isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
        }`}
      >
        {card}
      </div>
    </div>
  );
}

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 75%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="story" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-executive text-camel">
            My Story
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tightish text-stone-800 sm:text-5xl">
            The journey.
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-light italic leading-relaxed text-stone-600">
            &ldquo;I bring Claire Dunphy&apos;s organizational obsession mixed
            with Phil&apos;s out-of-the-box optimism to every team I join. Here
            is the journey:&rdquo;
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-16 space-y-12 md:mt-20 md:space-y-16">
          {/* static track */}
          <div className="absolute left-5 top-0 bottom-0 w-px -translate-x-1/2 bg-stone-300 md:left-1/2" />
          {/* drawing camel line */}
          <motion.div
            style={{ scaleY: progress }}
            className="absolute left-5 top-0 bottom-0 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-camel via-camel to-camel/30 md:left-1/2"
          />

          {items.map((it, i) => (
            <TimelineRow key={it.company} item={it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
