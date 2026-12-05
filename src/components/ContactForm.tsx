import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
type Fields = "name" | "email" | "message";
export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const submitting = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Partial<Record<Fields, string>> = {};
    (["name", "email", "message"] as Fields[]).forEach((field) => {
      const value = String(data.get(field) || "").trim();
      data.set(field, value);
      if (!value) nextErrors[field] = `Please enter your ${field}.`;
    });
    if (
      data.get("email") &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email")))
    )
      nextErrors.email = "Please enter a valid email address.";
    setErrors(nextErrors);
    setStatus("idle");
    if (Object.keys(nextErrors).length) {
      form
        .querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)
        ?.focus();
      return;
    }
    submitting.current = true;
    setStatus("loading");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://formspree.io/f/xrbylbjr", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Message not accepted");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      noValidate
      aria-label="Contact John"
      aria-busy={status === "loading"}
    >
      <div className="form-row">
        {(["name", "email"] as const).map((field) => (
          <div className="form-field" key={field}>
            <label htmlFor={`contact-${field}`}>
              {field === "name" ? "Your name" : "Email address"}{" "}
              <span aria-hidden="true">*</span>
            </label>
            <input
              id={`contact-${field}`}
              name={field}
              type={field === "email" ? "email" : "text"}
              autoComplete={field}
              placeholder={
                field === "name" ? "How should I call you?" : "you@example.com"
              }
              required
              maxLength={field === "name" ? 100 : 254}
              aria-invalid={!!errors[field]}
              aria-describedby={errors[field] ? `${field}-error` : undefined}
            />
            {errors[field] && (
              <p className="field-error" id={`${field}-error`}>
                {errors[field]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">
          Your message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about the opportunity or what you have in mind…"
          required
          maxLength={5000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p className="field-error" id="message-error">
            {errors.message}
          </p>
        )}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <p className="form-status">
            Thanks for reaching out! Your message has been sent.
          </p>
        )}
        {status === "error" && (
          <p className="field-error" role="alert">
            Your message couldn’t be sent. Please try again or email me
            directly.
          </p>
        )}
      </div>
      <div className="form-bottom">
        <span>All fields are required.</span>
        <button
          className="button primary"
          type="submit"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              Sending… <LoaderCircle className="spin" size={18} />
            </>
          ) : (
            <>
              Send message <ArrowUpRight size={19} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
