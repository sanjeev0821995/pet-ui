"use client";

import { FormEvent, useState } from "react";

export function DesignRequirementForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const formData = new FormData(event.currentTarget);
    const file = formData.get("attachment") as File | null;

    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      requirement: String(formData.get("requirement") ?? ""),
      topic: "Custom Bottle Design Requirement",
      attachmentName: file?.name ?? "No file attached",
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setStatus(result.error ?? "Unable to send requirement.");
        return;
      }

      setStatus(result.message ?? "Requirement submitted.");
      event.currentTarget.reset();
    } catch {
      setStatus("Network issue while sending requirement.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card-surface p-6">
      <h3 className="font-heading text-xl font-bold">Upload Requirement Brief</h3>
      <p className="mt-2 text-sm text-muted">Share bottle dimensions, quantity expectations, and reference visuals.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Name"
          className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <input
          name="phone"
          required
          placeholder="Phone"
          className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <input
          name="attachment"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
          className="rounded-lg border border-line bg-background px-3 py-2 text-sm text-muted outline-none file:mr-3 file:rounded file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />
        <textarea
          name="requirement"
          required
          rows={4}
          placeholder="Requirement details"
          className="rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent sm:col-span-2"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit Requirement"}
      </button>

      {status ? <p className="mt-3 text-sm text-muted">{status}</p> : null}
    </form>
  );
}
