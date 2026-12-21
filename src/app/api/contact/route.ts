import { NextResponse } from "next/server";
import { Resend } from "resend";

import { validateContactInput } from "@/lib/contact-schema";
import { verifyContactToken } from "@/lib/contact-token";

const MAX_BODY_BYTES = 16_000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
};

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

// Best-effort per-instance rate limiting. In a multi-instance serverless
// deployment this is supplemented by the signed timing token and honeypot.
const rateLimitBuckets = new Map<string, RateLimitBucket>();

function jsonResponse(body: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: { ...NO_STORE_HEADERS, ...headers },
  });
}

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp?.trim();

  return ip || "anonymous";
}

function checkRateLimit(key: string, now: number) {
  if (rateLimitBuckets.size > 2000) {
    for (const [bucketKey, bucket] of rateLimitBuckets) {
      if (bucket.resetAt <= now) {
        rateLimitBuckets.delete(bucketKey);
      }
    }
  }

  const existing = rateLimitBuckets.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitBuckets.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true as const, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return {
      allowed: false as const,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((existing.resetAt - now) / 1000),
      ),
    };
  }

  existing.count += 1;
  return { allowed: true as const, retryAfterSeconds: 0 };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function multilineHtml(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function buildOwnerEmail({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const text = [
    "New portfolio enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
    "",
    "— Sent from the portfolio contact form",
  ].join("\n");

  const html = `
    <div style="background:#080d18;padding:32px;font-family:Arial,Helvetica,sans-serif;color:#f5f7ff;">
      <div style="max-width:560px;margin:0 auto;background:#101827;border:1px solid rgba(245,247,255,0.12);border-radius:16px;padding:28px;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#42d9f5;">Portfolio enquiry</p>
        <h1 style="margin:0 0 22px;font-size:22px;line-height:1.3;color:#f5f7ff;">${escapeHtml(subject)}</h1>
        <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:22px;">
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#b5c0d2;width:72px;">Name</td>
            <td style="padding:8px 0;font-size:14px;color:#f5f7ff;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;font-size:12px;color:#b5c0d2;">Email</td>
            <td style="padding:8px 0;font-size:14px;color:#f5f7ff;"><a href="mailto:${escapeHtml(email)}" style="color:#42d9f5;text-decoration:none;">${escapeHtml(email)}</a></td>
          </tr>
        </table>
        <div style="border-top:1px solid rgba(245,247,255,0.12);padding-top:20px;font-size:15px;line-height:1.75;color:#dce3ef;">
          ${multilineHtml(message)}
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { ok: false, error: "Unsupported request format." },
        415,
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "Message is too large." }, 413);
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: "Message is too large." }, 413);
    }

    let payload: Record<string, unknown>;

    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return jsonResponse(
          { ok: false, error: "Invalid request body." },
          400,
        );
      }
      payload = parsed as Record<string, unknown>;
    } catch {
      return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
    }

    // Honeypot: bots that fill the hidden field receive a success-shaped
    // response, but nothing is sent and no rate-limit slot is consumed.
    if (
      typeof payload.companyWebsite === "string" &&
      payload.companyWebsite.trim().length > 0
    ) {
      return jsonResponse({ ok: true, message: "Message sent successfully." });
    }

    const now = Date.now();
    const rateLimit = checkRateLimit(getClientKey(request), now);

    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Too many messages have been sent from this connection. Please try again later.",
        },
        429,
        { "Retry-After": String(rateLimit.retryAfterSeconds) },
      );
    }

    const validation = validateContactInput(payload);

    if (!validation.ok) {
      return jsonResponse(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors: validation.errors,
        },
        400,
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.CONTACT_FROM_EMAIL?.trim();
    const to = process.env.CONTACT_TO_EMAIL?.trim();

    if (!apiKey || !from || !to) {
      console.error(
        "[contact] Missing email configuration. Set RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.",
      );
      return jsonResponse(
        {
          ok: false,
          error:
            "The contact form isn't available right now. Please try again later.",
        },
        503,
      );
    }

    const tokenCheck = verifyContactToken(payload.token, now);

    if (!tokenCheck.ok) {
      if (tokenCheck.reason === "unconfigured" || tokenCheck.reason === "invalid") {
        return jsonResponse(
          {
            ok: false,
            code: "FORM_EXPIRED",
            error:
              "Your form session has expired. Please refresh the page and try again.",
          },
          400,
        );
      }

      if (tokenCheck.reason === "too_fast") {
        return jsonResponse(
          {
            ok: false,
            code: "FORM_NOT_READY",
            error: "Please wait a moment, then try sending your message again.",
          },
          400,
        );
      }

      return jsonResponse(
        {
          ok: false,
          code: "FORM_EXPIRED",
          error:
            "Your form session has expired. Please refresh the page and try again.",
        },
        400,
      );
    }

    const { name, email, subject, message } = validation.data;
    const { text, html } = buildOwnerEmail({ name, email, subject, message });
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Portfolio enquiry — ${subject}`,
      text,
      html,
    });

    if (error || !data?.id) {
      console.error(
        "[contact] Resend rejected the message:",
        error?.name ?? "UnknownError",
        error?.message ?? "No email id returned",
      );
      return jsonResponse(
        {
          ok: false,
          error:
            "Your message could not be sent right now. Please try again in a moment.",
        },
        502,
      );
    }

    return jsonResponse({
      ok: true,
      message: "Your message was sent successfully.",
    });
  } catch (error) {
    console.error(
      "[contact] Unexpected error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return jsonResponse(
      {
        ok: false,
        error:
          "Something went wrong while sending your message. Please try again.",
      },
      500,
    );
  }
}
