"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CircleCheck, Info, Phone, Send } from "lucide-react";
// Type-only import: erased at build time, so content.ts is not sent to the browser.
import type { enquiryForm } from "@/lib/content";
import { cn } from "@/lib/utils";

type EnquiryText = typeof enquiryForm;
type FieldName = keyof EnquiryText["fields"];
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "not-connected" | "failed";

const emptyValues: Values = { name: "", email: "", phone: "", service: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s-]{7,20}$/;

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
 * Sending: if NEXT_PUBLIC_FORM_ENDPOINT is set (a Formspree URL, for
 * example), the enquiry is posted there and the supplied "received" message
 * is shown only when that succeeds. Until then, a valid submit explains that
 * online sending is not connected and offers the phone number instead.
 *
 * Performance: all text arrives as props from the Contact section (a Server
 * Component) instead of importing content.ts, which would add the whole
 * site's text and icons to the JavaScript phones download.
 */
type EnquiryFormProps = {
  /** All form text from content.ts (labels, messages, endpoint). */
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

    if (!text.endpoint) {
      setStatus("not-connected");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(text.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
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
      className: cn(
        "mt-2 block w-full rounded-md border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-soft/60",
        "focus:border-brand-strong focus:ring-3 focus:ring-brand/20",
        hasError ? "border-error" : "border-line hover:border-ink/25",
      ),
    };
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <Label name="name" text={text} />
        <input type="text" autoComplete="name" required {...fieldProps("name")} />
        <ErrorText name="name" message={errors.name} />
      </div>

      <div>
        <Label name="email" text={text} />
        <input type="email" autoComplete="email" inputMode="email" required {...fieldProps("email")} />
        <ErrorText name="email" message={errors.email} />
      </div>

      <div>
        <Label name="phone" text={text} optional />
        <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps("phone")} />
        <ErrorText name="phone" message={errors.phone} />
      </div>

      <div>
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
      </div>

      <div className="sm:col-span-2">
        <Label name="message" text={text} />
        <textarea rows={5} required {...fieldProps("message")} className={cn(fieldProps("message").className, "resize-y")} />
        <ErrorText name="message" message={errors.message} />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[4px] bg-brand-strong px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_rgb(0_119_200/0.7)] transition-colors duration-200 hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
          />
          {status === "sending" ? text.sendingLabel : text.submitLabel}
          <Send size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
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
      </div>
    </form>
  );
}
