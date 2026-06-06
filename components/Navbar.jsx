"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "Impact", href: "#impact" },
  { label: "Story", href: "#story" },
  { label: "Skills", href: "#skills" },
];

// Slow diagonal light sweep — like light catching brushed metal.
function Shimmer() {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
      initial={{ x: "-160%" }}
      animate={{ x: "160%" }}
      transition={{
        duration: 1.1,
        ease: [0.33, 1, 0.68, 1],
        repeat: Infinity,
        repeatDelay: 2.9,
      }}
    />
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-stone-200 bg-[#fdfbf7]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Left: avatar + name */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-stone-900 ring-1 ring-stone-300 transition group-hover:ring-camel">
            <span className="text-sm font-semibold tracking-executive text-stone-50">
              TA
            </span>
          </span>
          <span className="text-base font-bold tracking-tightish text-stone-800 sm:text-lg">
            TULSI AGARWAL
          </span>
        </a>

        {/* Center: links (desktop) */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-stone-500 transition-colors duration-200 hover:text-stone-900"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-camel transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right: CTAs (desktop) */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#contact"
            className="text-sm font-medium text-stone-500 transition-colors duration-200 hover:text-stone-900"
          >
            Get in Touch
          </a>
          <a
            href="/Tulsi_Agarwal_CV.pdf"
            download
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-camel px-5 py-2.5 text-sm font-semibold text-stone-900 transition-all duration-300 hover:bg-camel-dark hover:shadow-camel-soft"
          >
            <Shimmer />
            <svg
              className="relative h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="relative">Download Resume</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-300 text-stone-800 md:hidden"
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-stone-200 bg-[#fdfbf7]/95 px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-stone-700"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-base font-medium text-stone-700"
            >
              Get in Touch
            </a>
            <a
              href="/Tulsi_Agarwal_CV.pdf"
              download
              className="relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-camel px-5 py-3 text-sm font-semibold text-stone-900"
            >
              <Shimmer />
              <span className="relative">Download Resume</span>
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
