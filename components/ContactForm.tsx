"use client";

import { useState, type FormEvent } from "react";
import { submitContact } from "@/lib/contact-client";

type Status = "idle" | "loading" | "success" | "error";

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
    <form onSubmit={handleSubmit} className="max-w-[36rem] space-y-6 px-1 pb-10 pt-6 text-body font-normal tracking-normal">
      {/* Honeypot field — hidden from real users, bots tend to fill it in. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="block">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          type="text"
          required
          className="field"
        />
      </div>

      <div>
        <label htmlFor="email" className="block">
          Email
        </label>
        <input
          id="email"
          name="email"
          autoComplete="email"
          type="email"
          required
          className="field"
        />
      </div>

      <div>
        <label htmlFor="message" className="block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="field"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-ink px-6 py-3 font-medium text-paper transition-colors hover:bg-widow disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>

      {status === "success" && (
        <p role="status" className="font-medium">
          Message sent. I&apos;ll reply by email.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="font-medium text-widow">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
