"use client";

import { useState, type FormEvent } from "react";
import { submitContact } from "@/lib/contact-client";
import { PINS } from "./Spider";

type Status = "idle" | "loading" | "success" | "error";

function Stamp() {
  return (
    <svg
      viewBox="0 0 120 140"
      aria-hidden="true"
      className="h-[calc(140*var(--u))] shrink-0 rotate-[2.4deg] self-end drop-shadow-[2px_3px_0_rgba(0,0,0,.3)]"
    >
      <mask id="perforations">
        <rect width="120" height="140" fill="#fff" />
        <rect width="120" height="140" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 10" />
      </mask>
      <rect width="120" height="140" fill="#fff" mask="url(#perforations)" />
      <rect x="8" y="8" width="104" height="124" fill="#ff3b8d" />
      <g transform="translate(17 17) scale(.72)" fill="none" stroke="#0e0e0e" strokeWidth="6" strokeLinejoin="round">
        {["", "translate(120 0) scale(-1 1)"].map((side) => (
          <g key={side} transform={side || undefined}>
            {PINS.map(([wire, clasp]) => (
              <path key={wire} d={`${wire} ${clasp}`} />
            ))}
          </g>
        ))}
        <g fill="#0e0e0e" stroke="none">
          <path d="M60 18 L73 23 L80 36 L77 50 L68 58 L52 58 L43 50 L40 36 L47 23 Z" />
          <path d="M60 56 L70 61 L71 71 L60 78 L49 71 L50 61 Z" />
        </g>
        <path d="M52 32 L68 44 M68 32 L52 44" stroke="#ff3b8d" strokeWidth="5" />
      </g>
      <text x="60" y="125" textAnchor="middle" fontSize="19" className="fill-ink font-anton">
        KARACHI
      </text>
    </svg>
  );
}

/** A postcard addressed to Kirsh: the message on the left, who it's from on the right. */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const result = await submitContact(data);

    if (result.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Send Kirsh a postcard"
      className="paper-white grid -rotate-[1.1deg] grid-cols-[minmax(0,3fr)_minmax(0,2fr)] px-12 py-[calc(40*var(--u))] text-ink shadow-[10px_12px_0_#ff3b8d] max-md:grid-cols-1 max-md:px-5 max-md:py-8"
    >
      {/* Honeypot field — hidden from real users, bots tend to fill it in. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-col pr-9 max-md:pr-0">
        <label
          htmlFor="message"
          className="w-fit -rotate-1 font-marker text-[max(34px,calc(46*var(--u)))] leading-[1.5]"
        >
          Dear Kirsh,
        </label>
        <textarea id="message" name="message" required rows={7} className="ruled" />
      </div>

      <div className="flex flex-col border-ink pl-9 max-md:mt-8 max-md:border-t-[3px] max-md:pl-0 max-md:pt-6 md:border-l-[3px]">
        <Stamp />
        <label htmlFor="name" className="mt-[calc(16*var(--u))]">
          Your name
        </label>
        <input id="name" name="name" autoComplete="name" type="text" required className="line-field" />
        <label htmlFor="email" className="mt-[calc(34*var(--u))]">
          Your email
        </label>
        <input id="email" name="email" autoComplete="email" type="email" required className="line-field" />

        <div className="mt-[calc(40*var(--u))] flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="submit"
            disabled={status === "loading"}
            className="dymo min-h-[max(44px,calc(56*var(--u)))] px-6 text-[21px] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? "POSTING…" : "POST IT"}
          </button>
          {status === "success" && (
            <p role="status" className="min-w-0 flex-1 basis-40 leading-tight">
              Posted. I&apos;ll reply by email.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="min-w-0 flex-1 basis-40 leading-tight text-magenta">
              {errorMessage}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
