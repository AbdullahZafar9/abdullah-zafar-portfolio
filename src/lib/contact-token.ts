import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Signed timing tokens add a lightweight, stateless spam check to the contact
 * form. A token is issued when the form loads and only accepted after a short
 * minimum delay, so instant automated submissions are rejected.
 */
const MIN_AGE_MS = 2500;
const MAX_AGE_MS = 2 * 60 * 60 * 1000;
const MAX_TOKEN_LENGTH = 512;

export type TokenCheck =
  | { ok: true }
  | { ok: false; reason: "invalid" | "expired" | "too_fast" | "unconfigured" };

function getSigningSecret() {
  const secret =
    process.env.CONTACT_FORM_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim();

  if (!secret || secret.length < 16) {
    return null;
  }

  return secret;
}

export function createContactToken(now = Date.now()) {
  const secret = getSigningSecret();
  if (!secret) return null;

  const issuedPart = now.toString(36);
  const nonce = randomBytes(12).toString("base64url");
  const payload = `${issuedPart}.${nonce}`;
  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return {
    token: `${payload}.${signature}`,
    issuedAt: now,
  };
}

export function verifyContactToken(
  token: unknown,
  now = Date.now(),
): TokenCheck {
  const secret = getSigningSecret();
  if (!secret) {
    return { ok: false, reason: "unconfigured" };
  }

  if (typeof token !== "string" || token.length > MAX_TOKEN_LENGTH) {
    return { ok: false, reason: "invalid" };
  }

  const parts = token.split(".");
  if (parts.length !== 3) {
    return { ok: false, reason: "invalid" };
  }

  const [issuedPart, nonce, signature] = parts;

  if (
    !/^[0-9a-z]{1,16}$/.test(issuedPart) ||
    !/^[A-Za-z0-9_-]{8,64}$/.test(nonce) ||
    !/^[A-Za-z0-9_-]{32,64}$/.test(signature)
  ) {
    return { ok: false, reason: "invalid" };
  }

  const issuedAt = Number.parseInt(issuedPart, 36);
  if (!Number.isSafeInteger(issuedAt) || issuedAt <= 0) {
    return { ok: false, reason: "invalid" };
  }

  const expected = createHmac("sha256", secret)
    .update(`${issuedPart}.${nonce}`)
    .digest();
  const provided = Buffer.from(signature, "base64url");

  if (
    provided.length !== expected.length ||
    !timingSafeEqual(expected, provided)
  ) {
    return { ok: false, reason: "invalid" };
  }

  const age = now - issuedAt;

  if (age < MIN_AGE_MS) {
    return { ok: false, reason: "too_fast" };
  }

  if (age > MAX_AGE_MS) {
    return { ok: false, reason: "expired" };
  }

  return { ok: true };
}
