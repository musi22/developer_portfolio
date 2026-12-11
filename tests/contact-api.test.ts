import { describe, it, expect, beforeEach } from "vitest";
import { contactFormSchema } from "@/lib/validation";
import { escapeHtml, resetContactRateLimiter } from "@/lib/contact-utils";
import { POST } from "@/app/api/contact/route";

describe("Contact API Validation, Escaping & Rate Limiting", () => {
  beforeEach(() => {
    resetContactRateLimiter();
    delete process.env.RESEND_API_KEY;
  });

  it("validates valid contact payloads and rejects honeypot spam", () => {
    const ok = contactFormSchema.safeParse({
      name: "Jordan Lee",
      email: "jordan@example.com",
      company: "Acme Infra",
      message: "Interested in discussing backend engineering roles.",
      website_url: "",
    });
    expect(ok.success).toBe(true);

    const spam = contactFormSchema.safeParse({
      name: "Spam Bot",
      email: "bot@example.com",
      message: "Buy links now please!",
      website_url: "https://spam.example",
    });
    expect(spam.success).toBe(false);
  });

  it("escapes HTML special characters to prevent email template injection", () => {
    const escaped = escapeHtml(`<script>alert("xss")</script> & 'quote'`);
    expect(escaped).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;quote&#39;"
    );
  });

  it("returns 503 cleanly when RESEND_API_KEY is not configured", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.1" },
      body: JSON.stringify({
        name: "Jordan Lee",
        email: "jordan@example.com",
        company: "Acme",
        message: "Would like to discuss distributed systems work.",
        website_url: "",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(data.success).toBe(false);
  });

  it("rate limits repeated submissions from the same IP after 5 requests", async () => {
    for (let i = 0; i < 5; i++) {
      const req = new Request("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.2" },
        body: JSON.stringify({ name: "x" }),
      });
      const res = await POST(req);
      expect(res.status).toBe(400);
    }

    const blockedReq = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.2" },
      body: JSON.stringify({ name: "x" }),
    });
    const blockedRes = await POST(blockedReq);
    expect(blockedRes.status).toBe(429);
  });
});
