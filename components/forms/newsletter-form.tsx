"use client";

import { useId, useState } from "react";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm() {
  const id = useId();
  const [state, setState] = useState<State>({ status: "idle" });
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!emailPattern.test(email)) {
      setError("That email address does not look complete.");
      document.getElementById(`${id}-email`)?.focus();
      return;
    }

    setError(null);
    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const payload = (await response.json().catch(() => ({}))) as { message?: string };

      if (!response.ok) {
        setState({
          status: "error",
          message:
            payload.message ??
            `The signup did not go through. The server answered with HTTP ${response.status}. Try again in a moment.`,
        });
        return;
      }

      form.reset();
      setState({
        status: "success",
        message:
          payload.message ??
          "You are on the list. You will hear from us when there is something real to share.",
      });
    } catch {
      setState({
        status: "error",
        message:
          "The signup did not go through: the request could not reach the server. Check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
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
          placeholder="you@example.com"
          className="field__control"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-email-error` : `${id}-status`}
        />
        {error ? (
          <p id={`${id}-email-error`} className="field__error">
            {error}
          </p>
        ) : null}
      </div>

      <div className="field field--honeypot" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn--primary" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Signing up…" : "Get updates"}
        </button>
        <p className="meta max-w-[34ch]">
          Occasional, and only when there is something worth reading. Unsubscribe any time.
        </p>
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
