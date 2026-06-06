"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const EMAIL = "agarwal.12@iitj.ac.in";
const LINKEDIN = "https://www.linkedin.com/in/tulsi-agarwal";

// 1. Create a Google Sheet + Apps Script web app (steps in the chat),
// 2. paste its deployment URL (ends with /exec) below.
const SHEET_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzt60ArYJwjST3_hCzcXzoKpUAZtWQ3LHxonRjkqolXp5BOU4XFTZK6kD7HrnwChipiZg/exec";

const inputBase =
  "w-full bg-transparent border-b py-3 text-stone-800 placeholder:text-xs placeholder:font-semibold placeholder:uppercase placeholder:tracking-widest placeholder:text-stone-400 focus:outline-none transition-colors";

export default function Footer() {
  const [form, setForm] = useState({ name: "", company: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.company.trim()) e.company = "Please enter your company or fund";
    if (!form.message.trim()) e.message = "Please add a short message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      await fetch(SHEET_ENDPOINT, {
        method: "POST",
        mode: "no-cors", // Apps Script returns an opaque response; the row still saves
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          name: form.name.trim(),
          company: form.company.trim(),
          message: form.message.trim(),
        }),
      });
      setStatus("sent");
      setForm({ name: "", company: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  const fieldClass = (key) =>
    `${inputBase} ${errors[key] ? "border-red-400" : "border-stone-300 focus:border-camel"}`;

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
            <form className="space-y-6" onSubmit={onSubmit} noValidate>
              <div>
                <input
                  type="text"
                  aria-label="Name"
                  placeholder="Name"
                  value={form.name}
                  onChange={update("name")}
                  className={fieldClass("name")}
                />
                {errors.name && <p className="mt-2 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="text"
                  aria-label="Company or fund"
                  placeholder="Company / Fund"
                  value={form.company}
                  onChange={update("company")}
                  className={fieldClass("company")}
                />
                {errors.company && <p className="mt-2 text-xs text-red-500">{errors.company}</p>}
              </div>
              <div>
                <textarea
                  aria-label="Message"
                  placeholder="How can we scale together?"
                  rows="3"
                  value={form.message}
                  onChange={update("message")}
                  className={`${fieldClass("message")} resize-none`}
                />
                {errors.message && <p className="mt-2 text-xs text-red-500">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-camel px-8 py-3 font-medium text-stone-900 transition-transform duration-200 hover:scale-105 hover:bg-camel-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send Inquiry →"}
                </button>
                {status === "sent" && (
                  <span className="text-sm font-medium text-camel-dark">
                    ✓ Thank you — your inquiry has been received.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-sm font-medium text-red-500">
                    Something went wrong — please email me directly.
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
