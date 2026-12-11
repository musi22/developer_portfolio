"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

export function ContactForm({ enabled }: { enabled: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  if (!enabled) {
    return (
      <Card>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Direct Email Preferred
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Transactional email delivery is intentionally disabled in this environment when no server mail key is configured. Please reach out directly via email or LinkedIn for the fastest response.
        </p>
        <div className="mt-4">
          <a
            href="mailto:shawrashmi7@gmail.com?subject=Engineering%20Opportunity"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-primary-ink)] hover:opacity-90"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Compose Email to shawrashmi7@gmail.com</span>
          </a>
        </div>
      </Card>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          website_url: websiteUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.message || "Unable to send message. Please email shawrashmi7@gmail.com directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent successfully.");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setWebsiteUrl("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please email shawrashmi7@gmail.com directly.");
    }
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold text-[var(--text-primary)]">Send a Message</h2>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Server-validated, rate-limited inquiry form delivered via Resend.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            Team / Company (Optional)
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={100}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="min-h-11 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)]"
          />
        </div>

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            minLength={10}
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-secondary)] p-3.5 text-sm text-[var(--text-primary)]"
          />
        </div>

        {status === "success" && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-[var(--accent-success)]/30 bg-[var(--accent-success-soft)] px-3.5 py-2.5 text-sm text-[var(--accent-success)]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-[var(--accent-danger)]/30 bg-[var(--accent-danger-soft)] px-3.5 py-2.5 text-sm text-[var(--accent-danger)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        <Button type="submit" disabled={status === "submitting"}>
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
        </Button>
      </form>
    </Card>
  );
}
