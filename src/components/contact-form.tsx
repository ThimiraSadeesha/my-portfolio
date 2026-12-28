import { useState, type FormEvent } from "react";
import { ValidationError } from "yup";

import { mailSchema, type MailValues } from "@/utility/mail-schema";

type Status = "idle" | "sending" | "sent" | "limited" | "failed";

const EMPTY: MailValues = { name: "", email: "", subject: "", message: "" };

const FIELDS = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

const STATUS_TEXT: Partial<Record<Status, string>> = {
  sent: "Message sent. I'll reply by email.",
  limited: "You've reached the limit of 5 messages an hour. Try again later.",
  failed: "The message didn't send. Try again, or email me directly.",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-tint px-3.5 py-2.5 transition-colors focus:border-accent focus:outline-none";

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<MailValues>>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (key: keyof MailValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await mailSchema.validate(values, { abortEarly: false });
    } catch (error) {
      if (error instanceof ValidationError) {
        const next: Partial<MailValues> = {};
        for (const { path, message } of error.inner) {
          if (path) next[path as keyof MailValues] ??= message;
        }
        setErrors(next);
        document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      }
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) setValues(EMPTY);
      setStatus(res.ok ? "sent" : res.status === 429 ? "limited" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const errorText = (key: keyof MailValues) =>
    errors[key] && (
      <p
        id={`contact-${key}-error`}
        className="mt-1.5 text-sm text-red-600 dark:text-red-400"
      >
        {errors[key]}
      </p>
    );

  const shared = (key: keyof MailValues) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    className: inputClass,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      {FIELDS.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={`contact-${field.key}`}
            className="text-sm font-medium"
          >
            {field.label}
          </label>
          <input
            {...shared(field.key)}
            type={field.type}
            autoComplete={field.autoComplete}
            onChange={(e) => update(field.key, e.target.value)}
          />
          {errorText(field.key)}
        </div>
      ))}
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          {...shared("message")}
          rows={5}
          onChange={(e) => update("message", e.target.value)}
        />
        {errorText("message")}
      </div>
      <button type="submit" disabled={status === "sending"} className="button">
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="min-h-6 text-sm font-medium">
        {STATUS_TEXT[status]}
      </p>
    </form>
  );
}
