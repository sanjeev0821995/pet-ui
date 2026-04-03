"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  topic?: string;
  compact?: boolean;
};

export function ContactForm({ topic = "General Inquiry", compact = false }: ContactFormProps) {
  const [status, setStatus] = useState<string>("");
  const [mailtoUrl, setMailtoUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatus("");
    setMailtoUrl("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      requirement: String(formData.get("requirement") ?? ""),
      topic,
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string; mailtoUrl?: string; error?: string };

      if (!response.ok) {
        setStatus(data.error ?? "Unable to submit your inquiry. Please try again.");
        return;
      }

      setStatus(data.message ?? "Inquiry submitted successfully.");
      if (data.mailtoUrl) {
        setMailtoUrl(data.mailtoUrl);
      }
      event.currentTarget.reset();
    } catch {
      setStatus("Network error while sending inquiry. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={`card-surface ${compact ? "p-5" : "p-6 sm:p-7"}`}>
      <h3 className="font-heading text-xl font-bold">{topic}</h3>
      <p className="mt-2 text-sm text-muted">Tell us your requirement and our engineering team will respond quickly.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-muted">
          Name
          <input name="name" required className="mt-1 w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
        </label>
        <label className="text-sm text-muted">
          Phone
          <input name="phone" required className="mt-1 w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
        </label>
        <label className="text-sm text-muted">
          Email
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
        </label>
        <label className="text-sm text-muted sm:col-span-2">
          Requirement
          <textarea
            name="requirement"
            required
            rows={5}
            className="mt-1 w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Sending..." : "Send Inquiry"}
      </button>

      {status ? <p className="mt-3 text-sm text-muted">{status}</p> : null}
      {mailtoUrl ? (
        <a href={mailtoUrl} className="mt-2 inline-flex text-sm font-semibold text-accent underline">
          Open email client
        </a>
      ) : null}
    </form>
  );
}
