import { NextRequest, NextResponse } from "next/server";
import {
  buildContactEmailHtml,
  type ContactRequest,
} from "@/lib/contact";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    // The body comes from the browser unchecked: ignore non-strings, and cap the
    // attribution fields, which the visitor never sees or types.
    const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
    const clip = (value: unknown) => text(value).slice(0, 300);
    const spaces = Array.isArray(body.spaces)
      ? body.spaces
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim().slice(0, 60))
          .filter(Boolean)
          .slice(0, 12)
      : undefined;

    const payload: ContactRequest = {
      name: text(body.name),
      email: text(body.email),
      phone: text(body.phone),
      address: text(body.address),
      city: text(body.city).slice(0, 60),
      service: text(body.service),
      spaces: spaces && spaces.length > 0 ? spaces : undefined,
      budget: text(body.budget),
      details: text(body.details),
      source: clip(body.source),
      landingPage: clip(body.landingPage),
      referrer: clip(body.referrer),
      utm: clip(body.utm),
    };

    // Mirror the form: name and email are the only starred fields.
    if (!payload.name || !payload.email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY not set");
      return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
    }

    const html = buildContactEmailHtml(payload);

    const subjectScope =
      payload.service ||
      (payload.spaces && payload.spaces.length > 0 ? payload.spaces[0] : "");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        // onboarding@resend.dev only delivers to the Resend account owner. Set
        // CONTACT_FROM_EMAIL to an address on a domain verified in Resend.
        from: process.env.CONTACT_FROM_EMAIL ?? "Visionable Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? "info@visionablelandscaping.com"],
        subject: subjectScope
          ? `New Consultation: ${payload.name}, ${subjectScope}`
          : `New Consultation: ${payload.name}`,
        html,
        reply_to: payload.email,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend error:", err);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
