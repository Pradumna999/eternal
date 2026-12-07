"use client";

import { useId, useState } from "react";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string };
type Errors = { name?: string; email?: string; message?: string };

const interests = [
  { value: "join", label: "Join the community" },
  { value: "collaborate", label: "Collaborate on research" },
  { value: "partner", label: "Partner with the lab" },
  { value: "other", label: "Something else" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({
  defaultInterest = "join",
  submitLabel = "Send",
}: {
  defaultInterest?: string;
  submitLabel?: string;
}) {
  const id = useId();
  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [interest, setInterest] = useState(defaultInterest);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Please add your name.";
    if (!emailPattern.test(email)) nextErrors.email = "That email address does not look complete.";
    if (message.length < 10) nextErrors.message = "A sentence or two is enough to start.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      if (first) document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, interest, message, website }),
      });
      const payload = (await response.json().catch(() => ({}))) as { message?: string };

      if (!response.ok) {
        setState({
          status: "error",
          message:
            payload.message ??
            `That did not send. The server answered with HTTP ${response.status}. Try again, or write to the address on the contact page.`,
        });
        return;
      }

      form.reset();
      setInterest(defaultInterest);
      setState({
        status: "success",
        message:
          payload.message ??
          "Your message is on its way. Someone will read it, and you will get a reply at the address you gave.",
      });
    } catch {
      setState({
        status: "error",
        message:
          "That did not send: the request could not reach the server. Check your connection and try again.",
      });
    }
  }

  const error = (field: keyof Errors) => errors[field];

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6" aria-describedby={`${id}-status`}>
      <div className="field">
        <label className="field__label" htmlFor={`${id}-name`}>
          Name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          className="field__control"
          aria-invalid={error("name") ? true : undefined}
          aria-describedby={error("name") ? `${id}-name-error` : undefined}
        />
        {error("name") ? (
          <p id={`${id}-name-error`} className="field__error">
            {error("name")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-email`}>
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          className="field__control"
          aria-invalid={error("email") ? true : undefined}
          aria-describedby={error("email") ? `${id}-email-error` : undefined}
        />
        {error("email") ? (
          <p id={`${id}-email-error`} className="field__error">
            {error("email")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-interest`}>
          What brings you here
        </label>
        <select
          id={`${id}-interest`}
          name="interest"
          className="field__control"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
        >
          {interests.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-message`}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          className="field__control"
          aria-invalid={error("message") ? true : undefined}
          aria-describedby={error("message") ? `${id}-message-error` : undefined}
        />
        {error("message") ? (
          <p id={`${id}-message-error`} className="field__error">
            {error("message")}
          </p>
        ) : null}
      </div>

      {/* Honeypot: a person never fills this in. */}
      <div className="field field--honeypot" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn--primary" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Sending…" : submitLabel}
        </button>
        <p className="meta max-w-[36ch]">We use your address to reply to you. Nothing else.</p>
      </div>

      <p
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        className={`text-[0.9375rem] leading-relaxed ${
          state.status === "error" ? "text-[#e8c3b5]" : "text-dust"
        }`}
      >
        {state.message ?? ""}
      </p>
    </form>
  );
}
