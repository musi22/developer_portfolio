import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";
import {
  escapeHtml,
  getClientIp,
  isContactRateLimited,
} from "@/lib/contact-utils";
import { profile } from "@/data/profile";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isContactRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many messages sent recently. Please try again later or email directly.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors,
          message: "Validation failed. Please review your input fields.",
        },
        { status: 400 }
      );
    }

    const { name, email, company, message, website_url } = parsed.data;

    // Silent drop for honeypot spam submissions
    if (website_url && website_url.length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: `Email delivery is not configured. Please email directly at ${profile.email}.`,
        },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = escapeHtml((company || "Not specified").trim());
    const safeMessage = escapeHtml(message.trim());

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: profile.email,
      replyTo: email.trim(),
      subject: `Portfolio Inquiry from ${name.trim().replace(/[\r\n]+/g, " ")}`,
      text: `From: ${name.trim()} <${email.trim()}>\nCompany: ${company || "N/A"}\n\n${message.trim()}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0B1018; color: #F8FAFC; border-radius: 12px; border: 1px solid #263244;">
          <h2 style="color: #60A5FA; margin-top: 0; font-size: 18px;">Portfolio Inquiry</h2>
          <p style="margin: 6px 0;"><strong>Sender:</strong> ${safeName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 6px 0;"><strong>Company:</strong> ${safeCompany}</p>
          <hr style="border: 0; border-top: 1px solid #263244; margin: 16px 0;" />
          <pre style="white-space: pre-wrap; font-family: monospace; font-size: 13px; line-height: 1.6; margin: 0;">${safeMessage}</pre>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: `Unable to deliver message at this moment. Please email ${profile.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thank you. Your message has been sent.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: `An unexpected error occurred. Please email ${profile.email} directly.`,
      },
      { status: 500 }
    );
  }
}
