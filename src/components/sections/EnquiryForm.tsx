"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CircleCheck, Info, Phone, Send } from "lucide-react";
// Type-only import: erased at build time, so content.ts is not sent to the browser.
import type { enquiryForm } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Item } from "@/components/motion/Motion";

type EnquiryText = typeof enquiryForm;
type FieldName = keyof EnquiryText["fields"];
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "not-connected" | "failed";

const emptyValues: Values = { name: "", company: "", phone: "", email: "", service: "", location: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s-]{7,20}$/;
/**
 * Longest allowed value per field (security audit, 19 Dec 2026). Used twice:
 * as the inputs' maxLength (the browser stops typing and pasting there) and
 * in validate(), so the limit holds even if the HTML attribute is bypassed.
 */
const MAX_LENGTH = { name: 100, company: 150, phone: 20, email: 254, location: 100, message: 3000 } as const;
type LimitedField = keyof typeof MAX_LENGTH;
/** Web3Forms submission endpoint (from its documentation). */
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

/** Checks every field and returns a message for each one that is wrong. */
function validate(values: Values, text: EnquiryText["errors"]): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = text.name;
  if (!values.email.trim()) errors.email = text.emailMissing;
  else if (!EMAIL.test(values.email.trim())) errors.email = text.emailInvalid;
  // Phone is optional, but must look like a phone number when given
  if (values.phone.trim() && !PHONE.test(values.phone.trim())) errors.phone = text.phoneInvalid;
  if (!values.service) errors.service = text.service;
  if (values.message.trim().length < 10) errors.message = text.message;
  // Length limits come last so a missing or badly formatted value keeps its
  // own, more useful message.
  for (const name of Object.keys(MAX_LENGTH) as LimitedField[]) {
    if (!errors[name] && values[name].trim().length > MAX_LENGTH[name]) {
      errors[name] = text.tooLong.replace("{max}", String(MAX_LENGTH[name]));
    }
  }
  return errors;
}

/** Field label, with a red star for required fields or "(optional)". */
function Label({ name, text, optional }: { name: FieldName; text: EnquiryText; optional?: boolean }) {
  return (
    <label htmlFor={`enquiry-${name}`} className="text-sm font-medium text-ink">
      {text.fields[name]}
      {optional ? (
        <span className="ml-1 font-normal text-ink-soft">{text.optionalLabel}</span>
      ) : (
        <span aria-hidden="true" className="ml-0.5 text-error">
          *
        </span>
      )}
    </label>
  );
}

/** The error message under a field; its id is what the field's aria-describedby points to. */
function ErrorText({ name, message }: { name: FieldName; message?: string }) {
  if (!message) return null;
  return (
    <p id={`enquiry-${name}-error`} className="mt-1.5 animate-fade-down text-[13px] text-error">
      {message}
    </p>
  );
}

/**
 * The enquiry form, with validation written by hand (no form library):
 *
 * - The browser's own pop-ups are turned off (`noValidate`) so every message
 *   looks the same and is read out by screen readers: each field points to
 *   its message with `aria-describedby` and is marked `aria-invalid`.
 * - Messages appear after the first submit, then update as the visitor types.
 * - On a failed submit, focus moves to the first field that needs fixing.
 *
 * Sending: through Web3Forms (https://web3forms.com), which emails each
 * enquiry to the address its access key was created with. The browser posts
 * the enquiry as JSON; the supplied "received" message is shown only when
 * Web3Forms replies `success: true`. A hidden "botcheck" box catches spam
 * bots (people never see it, bots tick every box). If no access key is set
 * (NEXT_PUBLIC_WEB3FORMS_KEY), a valid submit explains that online sending
 * is not connected and offers the phone number instead.
 *
 * Performance: all text arrives as props from the Contact section (a Server
 * Component) instead of importing content.ts, which would add the whole
 * site's text and icons to the JavaScript phones download.
 */
type EnquiryFormProps = {
  /** All form text from content.ts (labels, messages, access key). */
  text: EnquiryText;
  /** Options for the "Service Required" list. */
  services: string[];
  phone: string;
  phoneHref: string;
};

export function EnquiryForm({ text, services, phone, phoneHref }: EnquiryFormProps) {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    if (submitted) setErrors(validate(next, text.errors));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const found = validate(values, text.errors);
    setErrors(found);
    const firstInvalid = (Object.keys(text.fields) as FieldName[]).find((name) => found[name]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!text.accessKey) {
      setStatus("not-connected");
      return;
    }

    const botcheck = formRef.current?.querySelector<HTMLInputElement>('[name="botcheck"]')?.checked ?? false;

    setStatus("sending");
    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: text.accessKey,
          subject: `${text.emailSubject}: ${values.service}`,
          from_name: text.emailFromName,
          botcheck,
          // Web3Forms uses "email" as the reply-to address, so replying to
          // the enquiry email answers the visitor directly.
          name: values.name.trim(),
          company: values.company.trim() || "Not given",
          email: values.email.trim(),
          phone: values.phone.trim() || "Not given",
          service: values.service,
          location: values.location.trim() || "Not given",
          message: values.message.trim(),
        }),
        // Give up after 15 seconds instead of leaving the visitor waiting.
        signal: AbortSignal.timeout(15000),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error(`Status ${response.status}`);
      setStatus("sent");
      setValues(emptyValues);
      setSubmitted(false);
    } catch {
      setStatus("failed");
    }
  }

  /** Shared props for every field: name, value, error wiring. */
  function fieldProps(name: FieldName) {
    const hasError = Boolean(errors[name]);
    return {
      id: `enquiry-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `enquiry-${name}-error` : undefined,
      maxLength: name in MAX_LENGTH ? MAX_LENGTH[name as LimitedField] : undefined,
      className: cn(
        "mt-2 block w-full rounded-md border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow,background-color] duration-300 ease-out placeholder:text-placeholder",
        "focus:border-brand-strong focus:bg-brand-wash/40 focus:ring-3 focus:ring-brand/25",
        hasError ? "border-error" : "border-line hover:border-ink/25",
      ),
    };
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Spam trap: hidden from people and screen readers; bots tick it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <Item variant="rise">
        <Label name="name" text={text} />
        <input type="text" autoComplete="name" required {...fieldProps("name")} />
        <ErrorText name="name" message={errors.name} />
      </Item>

      <Item variant="rise">
        <Label name="company" text={text} optional />
        <input type="text" autoComplete="organization" {...fieldProps("company")} />
        <ErrorText name="company" message={errors.company} />
      </Item>

      <Item variant="rise">
        <Label name="phone" text={text} optional />
        <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps("phone")} />
        <ErrorText name="phone" message={errors.phone} />
      </Item>

      <Item variant="rise">
        <Label name="email" text={text} />
        <input type="email" autoComplete="email" inputMode="email" required {...fieldProps("email")} />
        <ErrorText name="email" message={errors.email} />
      </Item>

      <Item variant="rise">
        <Label name="service" text={text} />
        <select required {...fieldProps("service")}>
          <option value="" disabled>
            {text.servicePlaceholder}
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        <ErrorText name="service" message={errors.service} />
      </Item>

      <Item variant="rise">
        <Label name="location" text={text} optional />
        <input type="text" autoComplete="address-level2" {...fieldProps("location")} />
        <ErrorText name="location" message={errors.location} />
      </Item>

      <Item variant="rise" className="sm:col-span-2">
        <Label name="message" text={text} />
        <textarea rows={5} required {...fieldProps("message")} className={cn(fieldProps("message").className, "resize-y")} />
        <ErrorText name="message" message={errors.message} />
      </Item>

      <Item variant="rise" className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[4px] bg-brand-strong px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_rgb(0_119_200/0.7)] transition-[background-color,translate,box-shadow,scale] duration-200 hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-glow focus-visible:-translate-y-0.5 focus-visible:shadow-glow active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:hover:translate-y-0 disabled:opacity-70 sm:w-auto"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[400%] group-focus-visible:translate-x-[400%]"
          />
          {status === "sending" ? text.sendingLabel : text.submitLabel}
          <Send size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
        </button>

        {/* Result message, announced by screen readers when it appears */}
        <div aria-live="polite" className="mt-5 empty:hidden">
          {status === "sent" && (
            <p className="flex animate-fade-down gap-3 rounded-md bg-leaf/10 p-4 text-[15px] text-ink">
              <CircleCheck size={20} aria-hidden="true" className="shrink-0 text-leaf" />
              {text.successMessage}
            </p>
          )}
          {(status === "not-connected" || status === "failed") && (
            <div className="flex animate-fade-down gap-3 rounded-md bg-sun/15 p-4 text-[15px] text-ink">
              <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
              <div>
                <p>{status === "failed" ? text.errorMessage : text.notConnectedMessage}</p>
                <a
                  href={`tel:${phoneHref}`}
                  className="mt-2 inline-flex items-center gap-2 font-bold text-brand-strong underline underline-offset-4 hover:text-brand-deep"
                >
                  <Phone size={15} aria-hidden="true" />
                  {phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </Item>
    </form>
  );
}
