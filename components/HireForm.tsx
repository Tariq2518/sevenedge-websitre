"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { siteConfig, mailtoLink } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const projectTypes = [
  "New Android app",
  "New iOS app",
  "Android and iOS app",
  "Improve or fix an existing app",
  "Web app or website",
  "UI design",
  "Something else",
];

const budgets = [
  "Under $1,000",
  "$1,000 to $5,000",
  "$5,000 to $15,000",
  "Over $15,000",
  "Not sure yet",
];

const timelines = ["As soon as possible", "Within a month", "1 to 3 months", "Flexible"];

const inputClass =
  "min-h-[44px] w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-content-primary focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

/** Project brief form for /hire. Posts to the same /api/contact function. */
export default function HireForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "");

    const payload = {
      kind: "hire",
      name: get("name"),
      email: get("email"),
      service: get("projectType"),
      budget: get("budget"),
      timeline: get("timeline"),
      link: get("link"),
      message: get("message"),
      company: get("company"),
    };

    const next: FieldErrors = {};
    if (payload.name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(payload.email)) next.email = "Please enter a valid email address.";
    if (payload.message.trim().length < 20)
      next.message = "Please describe the project in a few sentences (at least 20 characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (res.ok && result.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      setStatus("error");
      setServerMessage(
        result.message ||
          "Your request could not be sent. Please email it instead using the button below.",
      );
    } catch {
      setStatus("error");
      setServerMessage("We couldn't reach the server. Please email your request instead.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card flex flex-col items-center gap-3 p-8 text-center sm:p-12">
        <CheckCircle2 className="h-10 w-10 text-brand" aria-hidden="true" />
        <h3 className="text-xl font-semibold text-content-primary">Request received</h3>
        <p className="max-w-sm text-sm text-content-secondary">
          Thanks. Tariq will read your brief and reply to the email address you gave.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-secondary mt-2">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative flex flex-col gap-5 p-6 sm:p-8">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="hire-company">Company (leave this empty)</label>
        <input id="hire-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" id="hire-name" name="name" type="text" autoComplete="name" error={errors.name} />
        <Field label="Email" id="hire-email" name="email" type="email" autoComplete="email" error={errors.email} />
      </div>

      <Select label="What do you need?" id="hire-type" name="projectType" options={projectTypes} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select label="Budget" id="hire-budget" name="budget" options={budgets} defaultValue="Not sure yet" />
        <Select label="Timeline" id="hire-timeline" name="timeline" options={timelines} defaultValue="Flexible" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="hire-link" className="text-sm font-medium text-content-primary">
          Existing app, website or design link <span className="font-normal text-content-secondary">(optional)</span>
        </label>
        <input id="hire-link" name="link" type="url" inputMode="url" placeholder="https://" className={inputClass} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="hire-message" className="text-sm font-medium text-content-primary">
          About the project
        </label>
        <textarea
          id="hire-message"
          name="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "hire-message-error" : undefined}
          className={`${inputClass} py-3`}
          placeholder="What should the app do, who is it for, and what does a good first version look like?"
        />
        {errors.message && (
          <p id="hire-message-error" className="text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && serverMessage && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
          <span>{serverMessage}</span>
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            "Send project request"
          )}
        </button>
        <a href={mailtoLink} className="btn-secondary w-full sm:w-auto">
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email instead
        </a>
      </div>

      <p className="text-xs text-content-secondary">
        Your details are only used to reply to this request. You can also write to{" "}
        <a href={mailtoLink} className="font-medium text-brand hover:underline">
          {siteConfig.email}
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  ...props
}: { label: string; id: string; name: string; type: string; autoComplete?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-content-primary">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  id,
  name,
  options,
  defaultValue,
}: { label: string; id: string; name: string; options: string[]; defaultValue?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-content-primary">
        {label}
      </label>
      <select id={id} name={name} defaultValue={defaultValue ?? options[0]} className={inputClass}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
