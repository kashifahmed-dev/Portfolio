"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import { SITE_LINKS } from "@/data/portfolio";
import Magnet from "@/components/Magnet";
import SpotlightCard from "@/components/tech/SpotlightCard";

const INQUIRY_TOPICS = [
  "Internship 2026",
  "Full-Stack Role",
  "Systems / MCP",
  "Collaboration",
] as const;

type Topic = (typeof INQUIRY_TOPICS)[number];
type FieldKey = "name" | "email" | "message";
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1500;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function validateField(field: FieldKey, value: string): string {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Enter at least 2 characters for your name.";
    return "";
  }
  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_RE.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
    return "";
  }
  if (!trimmed) return "Please include a short message.";
  if (trimmed.length < MESSAGE_MIN) {
    return `Write at least ${MESSAGE_MIN} characters so I have enough context.`;
  }
  return "";
}

export default function ContactForm() {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
  const isConfigured =
    accessKey.trim().length > 0 && accessKey !== "your_web3forms_access_key_here";

  const [topic, setTopic] = useState<Topic>("Internship 2026");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentAt, setSentAt] = useState("");
  const [liveNotice, setLiveNotice] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const errors: Record<FieldKey, string> = {
    name: validateField("name", values.name),
    email: validateField("email", values.email),
    message: validateField("message", values.message),
  };

  const showError = (field: FieldKey) =>
    (touched[field] || submitted) && errors[field].length > 0;

  const mailtoFallback = `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(
    `[${topic}] Hello Kashif`
  )}${values.message.trim() ? `&body=${encodeURIComponent(values.message.trim())}` : ""}`;

  const updateField = (field: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleBlur = (field: FieldKey) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    if (err) {
      setLiveNotice(`${field}: ${err}`);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTouched({ name: true, email: true, message: true });

    const fieldOrder: FieldKey[] = ["name", "email", "message"];
    const firstInvalid = fieldOrder.find((key) => errors[key].length > 0);

    if (firstInvalid) {
      const refMap = { name: nameRef, email: emailRef, message: messageRef };
      refMap[firstInvalid].current?.focus();
      setLiveNotice(`Please fix the form: ${errors[firstInvalid]}`);
      return;
    }

    // Silently ignore bot submissions when honeypot is checked
    if (botcheck) {
      setStatus("success");
      setSentAt(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
      return;
    }

    if (!isConfigured) {
      setStatus("error");
      setErrorMsg(
        "Contact form endpoint is not configured yet (missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY). Please use the direct email link below."
      );
      setLiveNotice("Contact form is missing its Web3Forms access key.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");
    setLiveNotice("Sending your message...");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio // ${topic}] Message from ${values.name.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          topic,
          message: values.message.trim(),
          botcheck: false,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Unable to deliver your message right now. Please try email instead."
        );
      }

      setStatus("success");
      setSentAt(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
      setLiveNotice("Message sent successfully. Thank you for reaching out.");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error while sending your message. Please try again or email directly.";
      setStatus("error");
      setErrorMsg(msg);
      setLiveNotice(`Submission error: ${msg}`);
    }
  };

  const handleReset = () => {
    setValues({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setSubmitted(false);
    setStatus("idle");
    setErrorMsg("");
    setSentAt("");
    setLiveNotice("Form cleared and ready for a new message.");
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  const inputBase =
    "w-full rounded-[4px] border bg-[var(--bg)] px-3.5 py-2.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--subtle)] transition-colors duration-200 focus:border-[var(--ink)] focus:outline-none";

  const fieldBorder = (field: FieldKey) =>
    showError(field)
      ? "border-dashed border-[var(--ink)] bg-[var(--surface-elevated)]/65"
      : "border-[var(--rule-strong)] hover:border-[var(--ink)]/55";

  return (
    <SpotlightCard withBeam beamDuration={12} className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--rule)] pb-3 font-mono text-[10px] tracking-[0.14em] text-[var(--subtle)]">
        <span>[ DIRECT DISPATCH ]</span>
        <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              isConfigured ? "bg-[var(--ink)]" : "border border-[var(--muted)]"
            }`}
          />
          {isConfigured ? "WEB3FORMS READY" : "ENV KEY REQUIRED"}
        </span>
      </div>

      {/* Screen-reader polite status region */}
      <div className="sr-only" role="status" aria-live="polite">
        {liveNotice}
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="contact-success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[340px] flex-col justify-between gap-6 py-4"
          >
            <div className="space-y-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[var(--ink)] bg-[var(--pill-bg)] text-[var(--pill-ink)]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--subtle)]">
                  STATUS // DISPATCHED {sentAt ? `· ${sentAt} IST` : ""}
                </p>
                <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[var(--ink)]">
                  Message received.
                </h3>
                <p className="text-[14px] leading-[1.65] text-[var(--muted)]">
                  Thanks, <span className="font-medium text-[var(--ink)]">{values.name.trim() || "there"}</span>. Your inquiry about{" "}
                  <span className="font-mono text-[12px] text-[var(--ink)]">{topic}</span> has been queued via Web3Forms. I typically reply within 24 hours.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-[var(--rule-strong)] bg-[var(--bg)] font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SEND ANOTHER MESSAGE</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            {/* Topic selector with Framer Motion layoutId indicator */}
            <fieldset className="space-y-2">
              <legend className="block font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]">
                TOPIC
              </legend>
              <div className="flex flex-wrap gap-1.5">
                {INQUIRY_TOPICS.map((item) => {
                  const active = item === topic;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      aria-pressed={active}
                      className={`relative cursor-pointer rounded-[3px] border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors ${
                        active
                          ? "border-[var(--ink)] text-[var(--pill-ink)]"
                          : "border-[var(--rule)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-topic-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-[2px] bg-[var(--pill-bg)]"
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Name & Email row */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]"
                >
                  NAME <span className="text-[var(--subtle)]">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={showError("name") ? "true" : "false"}
                  aria-describedby={showError("name") ? "contact-name-error" : undefined}
                  placeholder="Ada Lovelace"
                  className={`${inputBase} ${fieldBorder("name")}`}
                />
                {showError("name") && (
                  <p
                    id="contact-name-error"
                    className="flex items-start gap-1.5 font-mono text-[10.5px] leading-[1.45] text-[var(--ink)]"
                  >
                    <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="flex items-baseline justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]"
                >
                  <span>
                    EMAIL <span className="text-[var(--subtle)]">*</span>
                  </span>
                  <span id="contact-email-hint" className="text-[9px] tracking-[0.06em] text-[var(--subtle)]">
                    you@example.com
                  </span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={showError("email") ? "true" : "false"}
                  aria-describedby={
                    showError("email")
                      ? "contact-email-hint contact-email-error"
                      : "contact-email-hint"
                  }
                  placeholder="you@company.com"
                  className={`${inputBase} ${fieldBorder("email")}`}
                />
                {showError("email") && (
                  <p
                    id="contact-email-error"
                    className="flex items-start gap-1.5 font-mono text-[10.5px] leading-[1.45] text-[var(--ink)]"
                  >
                    <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Message field */}
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]"
                >
                  MESSAGE <span className="text-[var(--subtle)]">*</span>
                </label>
                <span className="font-mono text-[9.5px] tabular-nums text-[var(--subtle)]">
                  {values.message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={MESSAGE_MIN}
                maxLength={MESSAGE_MAX}
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                aria-invalid={showError("message") ? "true" : "false"}
                aria-describedby={showError("message") ? "contact-message-error" : undefined}
                placeholder="Share role details, timeline, stack, or project scope..."
                className={`${inputBase} ${fieldBorder("message")} resize-none leading-[1.55]`}
              />
              {showError("message") && (
                <p
                  id="contact-message-error"
                  className="flex items-start gap-1.5 font-mono text-[10.5px] leading-[1.45] text-[var(--ink)]"
                >
                  <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Anti-spam honeypot (hidden from users and assistive tech) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-botcheck">Leave blank</label>
              <input
                id="contact-botcheck"
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />
            </div>

            {/* Inline error banner */}
            {status === "error" && errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[4px] border border-dashed border-[var(--ink)] bg-[var(--surface-elevated)]/70 px-3.5 py-2.5 font-mono text-[11px] leading-[1.5] text-[var(--ink)]"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit button */}
            <Magnet padding={28} magnetStrength={4} maxOffset={5} wrapperClassName="block w-full">
              <button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
                className="group relative inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[3px] border border-[var(--ink)] bg-[var(--pill-bg)] font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--pill-ink)] transition-opacity hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-65"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[var(--shimmer-ink)] to-transparent"
                />
                {status === "submitting" ? (
                  <>
                    <Loader2 className="relative z-10 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span className="relative z-10">SENDING...</span>
                  </>
                ) : (
                  <>
                    <Send className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10">SEND MESSAGE</span>
                  </>
                )}
              </button>
            </Magnet>

            {/* Fallback mailto action */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--subtle)]">
              <span>{isConfigured ? "POWERED BY WEB3FORMS" : "SET NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY"}</span>
              <a
                href={mailtoFallback}
                className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                <span>USE EMAIL APP</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}
