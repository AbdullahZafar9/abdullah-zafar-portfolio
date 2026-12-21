export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactInput;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactValidationResult =
  | { ok: true; data: ContactInput }
  | { ok: false; errors: ContactFieldErrors };

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 5000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

function readString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function cleanSingleLine(value: string) {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim();
}

/**
 * Pure validator shared by the client form (for immediate feedback) and the
 * API route (as the authoritative check).
 */
export function validateContactInput(raw: unknown): ContactValidationResult {
  const source =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};

  const data: ContactInput = {
    name: cleanSingleLine(readString(source.name)),
    email: readString(source.email).trim().toLowerCase(),
    subject: cleanSingleLine(readString(source.subject)),
    message: readString(source.message)
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+\n/g, "\n")
      .trim(),
  };

  const errors: ContactFieldErrors = {};

  if (CONTROL_CHARACTERS.test(data.name) || CONTROL_CHARACTERS.test(data.subject)) {
    if (data.name.length < CONTACT_LIMITS.name.min) {
      errors.name = "Please enter your name (at least 2 characters).";
    } else if (data.name.length > CONTACT_LIMITS.name.max) {
      errors.name = `Name must be ${CONTACT_LIMITS.name.max} characters or fewer.`;
    } else {
      errors.name = "Name contains unsupported characters.";
    }
  } else if (data.name.length < CONTACT_LIMITS.name.min) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (data.name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Name must be ${CONTACT_LIMITS.name.max} characters or fewer.`;
  }

  if (!data.email) {
    errors.email = "Please enter your email address.";
  } else if (
    data.email.length > CONTACT_LIMITS.email.max ||
    !EMAIL_PATTERN.test(data.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (CONTROL_CHARACTERS.test(data.subject)) {
    errors.subject = "Subject contains unsupported characters.";
  } else if (data.subject.length < CONTACT_LIMITS.subject.min) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  } else if (data.subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Subject must be ${CONTACT_LIMITS.subject.max} characters or fewer.`;
  }

  if (CONTROL_CHARACTERS.test(data.message)) {
    errors.message = "Message contains unsupported characters.";
  } else if (data.message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please add a little more detail (at least ${CONTACT_LIMITS.message.min} characters).`;
  } else if (data.message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Message must be ${CONTACT_LIMITS.message.max.toLocaleString("en-US")} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data };
}
