"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const EMAIL = "agarwal.12@iitj.ac.in";
const LINKEDIN = "https://www.linkedin.com/in/tulsi-agarwal";

const inputBase =
  "w-full bg-transparent border-b border-stone-300 py-3 text-stone-800 placeholder:text-xs placeholder:font-semibold placeholder:uppercase placeholder:tracking-widest placeholder:text-stone-400 focus:outline-none focus:border-camel transition-colors";

export default function Footer() {
  const [form, setForm] = useState({ name: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Inquiry from ${form.name || "a visitor"}${form.company ? ` · ${form.company}` : ""}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.company ? `, ${form.company}` : ""}`
    );
    // Backend-free: open the visitor's mail client pre-filled.
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <footer id="contact" className="relative overflow-hidden px-5 py-28 sm:px-8 md:py-40">
      <span className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-camel/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          {/* Left column — the hook */}
          <Reveal>
            <div>
              <h2 className="font-serif text-5xl font-extrabold leading-[1.02] tracking-tightish text-stone-800 md:text-7xl">
                Let&apos;s build something{" "}
                <span className="text-camel">scalable.</span>
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-stone-500">
                Whether you are raising Series A, entering new markets, or
                streamlining operations—let&apos;s talk.
              </p>
            </div>
          </Reveal>

          {/* Right column — the executive inquiry form */}
          <Reveal delay={0.1}>
            <form className="space-y-8" onSubmit={onSubmit}>
              <input
                type="text"
                aria-label="Name"
                placeholder="Name"
                value={form.name}
                onChange={update("name")}
                className={inputBase}
              />
              <input
                type="text"
                aria-label="Company or fund"
                placeholder="Company / Fund"
                value={form.company}
                onChange={update("company")}
                className={inputBase}
              />
              <textarea
                aria-label="Message"
                placeholder="How can we scale together?"
                rows="3"
                value={form.message}
                onChange={update("message")}
                className={`${inputBase} resize-none`}
              />
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="rounded-full bg-camel px-8 py-3 font-medium text-stone-900 transition-transform duration-200 hover:scale-105 hover:bg-camel-dark"
                >
                  Send Inquiry →
                </button>
                {sent && (
                  <span className="text-sm font-light text-stone-500">
                    Thanks — opening your email client…
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        {/* Slim bottom bar */}
        <div className="mt-24 flex flex-col items-center gap-4 border-t border-stone-200 pt-8 sm:flex-row sm:justify-between">
          <span className="text-sm font-bold tracking-tightish text-stone-800">
            TULSI AGARWAL
          </span>
          <div className="flex items-center gap-6 text-sm text-stone-500">
            <a href={`mailto:${EMAIL}`} className="transition hover:text-camel-dark">
              {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-camel-dark"
            >
              LinkedIn
            </a>
          </div>
          <span className="text-xs text-stone-400">
            © {new Date().getFullYear()} · Built to scale.
          </span>
        </div>
      </div>
    </footer>
  );
}
