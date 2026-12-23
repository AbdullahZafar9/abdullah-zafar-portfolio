"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_LIMITS,
  validateContactInput,
  type ContactField,
  type ContactFieldErrors,
  type ContactInput,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface StoredToken {
  token: string;
  issuedAt: number;
}

const EMPTY_FIELDS: ContactInput = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELD_ORDER: ContactField[] = ["name", "email", "subject", "message"];
const TOKEN_REFRESH_AFTER_MS = 100 * 60 * 1000;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-destructive"
    >
      <AlertCircle
        aria-hidden="true"
        className="mt-px size-3.5 shrink-0"
      />
      <span>{message}</span>
    </p>
  );
}

export function ContactForm() {
  const idPrefix = useId();
  const [fields, setFields] = useState<ContactInput>(EMPTY_FIELDS);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const tokenRef = useRef<StoredToken | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const requestToken = useCallback(async (): Promise<StoredToken | null> => {
    try {
      const response = await fetch("/api/contact/token", {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        tokenRef.current = null;
        return null;
      }

      const payload: unknown = await response.json();
      const candidate =
        payload && typeof payload === "object"
          ? (payload as { token?: unknown; issuedAt?: unknown })
          : null;

      if (typeof candidate?.token !== "string") {
        tokenRef.current = null;
        return null;
      }

      const stored: StoredToken = {
        token: candidate.token,
        issuedAt:
          typeof candidate.issuedAt === "number"
            ? candidate.issuedAt
            : Date.now(),
      };
      tokenRef.current = stored;
      return stored;
    } catch {
      tokenRef.current = null;
      return null;
    }
  }, []);

  // Request a signed timing token as soon as the form mounts.
  useEffect(() => {
    void requestToken();
  }, [requestToken]);

  const isSubmitting = status === "submitting";

  const ids = {
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    subject: `${idPrefix}-subject`,
    message: `${idPrefix}-message`,
    nameError: `${idPrefix}-name-error`,
    emailError: `${idPrefix}-email-error`,
    subjectError: `${idPrefix}-subject-error`,
    messageError: `${idPrefix}-message-error`,
    messageHint: `${idPrefix}-message-hint`,
    formError: `${idPrefix}-form-error`,
  };

  const focusField = (field: ContactField) => {
    const refs = {
      name: nameRef,
      email: emailRef,
      subject: subjectRef,
      message: messageRef,
    } as const;
    refs[field].current?.focus();
  };

  const handleChange =
    (field: ContactField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setFields((previous) => ({ ...previous, [field]: value }));

      setErrors((previous) => {
        if (!previous[field]) return previous;
        const next = { ...previous };
        delete next[field];
        return next;
      });

      if (status === "error") {
        setStatus("idle");
        setFormError(null);
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setFormError(null);

    const validation = validateContactInput(fields);

    if (!validation.ok) {
      setErrors(validation.errors);
      const firstInvalid = FIELD_ORDER.find(
        (field) => validation.errors[field],
      );
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    setErrors({});
    setStatus("submitting");

    let token = tokenRef.current;
    if (
      !token ||
      Date.now() - token.issuedAt > TOKEN_REFRESH_AFTER_MS
    ) {
      token = await requestToken();
    }

    if (!token) {
      setStatus("error");
      setFormError(
        "The contact form is temporarily unavailable. Please try again shortly.",
      );
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...validation.data,
          token: token.token,
          companyWebsite: honeypot,
        }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const result =
        payload && typeof payload === "object"
          ? (payload as {
              ok?: unknown;
              error?: unknown;
              code?: unknown;
              fieldErrors?: ContactFieldErrors;
            })
          : {};

      if (response.ok && result.ok === true) {
        setFields(EMPTY_FIELDS);
        setHoneypot("");
        setErrors({});
        setFormError(null);
        setStatus("success");
        void requestToken();
        return;
      }

      if (result.fieldErrors && typeof result.fieldErrors === "object") {
        setErrors(result.fieldErrors);
      }

      setStatus("error");
      setFormError(
        typeof result.error === "string" && result.error.trim().length > 0
          ? result.error
          : "Your message could not be sent. Please try again.",
      );

      if (result.code === "FORM_EXPIRED" || result.code === "FORM_NOT_READY") {
        void requestToken();
      }
    } catch {
      setStatus("error");
      setFormError(
        "A network error interrupted your message. Please check your connection and try again.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="glass-panel flex min-h-[30rem] flex-col items-start justify-center rounded-2xl p-8 sm:p-10 lg:p-12"
      >
        <span
          aria-hidden="true"
          className="inline-flex size-14 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success"
        >
          <CheckCircle2 className="size-6" />
        </span>
        <p className="eyebrow mt-7 text-success">Server confirmed</p>
        <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-foreground">
          Message sent.
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
          Thank you for reaching out. Your message was accepted by the mail
          service and I&apos;ll get back to you as soon as I can.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-8"
          onClick={() => {
            setStatus("idle");
            setFormError(null);
            setErrors({});
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-accent-text">Send a message</p>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-success shadow-[0_0_0_3px_var(--success-soft)]"
          />
          Secure form
        </span>
      </div>

      <form noValidate onSubmit={handleSubmit} className="mt-8">
        {formError ? (
          <div
            id={ids.formError}
            role="alert"
            className="mb-7 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/[0.07] px-4 py-3.5 text-sm leading-relaxed text-destructive"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-destructive"
            />
            <p>{formError}</p>
          </div>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor={ids.name}
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Your name
            </label>
            <Input
              ref={nameRef}
              id={ids.name}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              required
              maxLength={CONTACT_LIMITS.name.max}
              value={fields.name}
              onChange={handleChange("name")}
              disabled={isSubmitting}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? ids.nameError : undefined}
            />
            <FieldError id={ids.nameError} message={errors.name} />
          </div>

          <div>
            <label
              htmlFor={ids.email}
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Email address
            </label>
            <Input
              ref={emailRef}
              id={ids.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              required
              maxLength={CONTACT_LIMITS.email.max}
              value={fields.email}
              onChange={handleChange("email")}
              disabled={isSubmitting}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? ids.emailError : undefined}
            />
            <FieldError id={ids.emailError} message={errors.email} />
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor={ids.subject}
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Subject
          </label>
          <Input
            ref={subjectRef}
            id={ids.subject}
            name="subject"
            type="text"
            placeholder="Role, project, or collaboration"
            required
            maxLength={CONTACT_LIMITS.subject.max}
            value={fields.subject}
            onChange={handleChange("subject")}
            disabled={isSubmitting}
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={errors.subject ? ids.subjectError : undefined}
          />
          <FieldError id={ids.subjectError} message={errors.subject} />
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <label
              htmlFor={ids.message}
              className="block text-sm font-medium text-foreground"
            >
              Message
            </label>
            <span
              id={ids.messageHint}
              className="font-mono text-[10px] tracking-[0.08em] text-muted"
            >
              {fields.message.length.toLocaleString("en-US")} /{" "}
              {CONTACT_LIMITS.message.max.toLocaleString("en-US")}
            </span>
          </div>
          <Textarea
            ref={messageRef}
            id={ids.message}
            name="message"
            rows={7}
            placeholder="Tell me about the role, project, or idea you have in mind…"
            required
            maxLength={CONTACT_LIMITS.message.max}
            value={fields.message}
            onChange={handleChange("message")}
            disabled={isSubmitting}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={[
              errors.message ? ids.messageError : null,
              ids.messageHint,
            ]
              .filter(Boolean)
              .join(" ")}
          />
          <FieldError id={ids.messageError} message={errors.message} />
        </div>

        {/* Honeypot field for bots. Hidden from people and assistive tech. */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor={`${idPrefix}-company-website`}>
            Company website
          </label>
          <input
            id={`${idPrefix}-company-website`}
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className={cn("group w-full sm:w-auto", isSubmitting && "cursor-wait")}
          >
            {isSubmitting ? (
              <>
                <Loader2 aria-hidden="true" className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send message
                <Send
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            )}
          </Button>

          <p className="max-w-[17rem] text-xs leading-relaxed text-muted">
            Your details are used only to reply to this message.
          </p>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
