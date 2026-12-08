"use client";

import { useId, useState } from "react";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string };
type Errors = {
  name?: string;
  email?: string;
  skills?: string;
  introduction?: string;
  funFact?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ submitLabel = "Send introduction" }: { submitLabel?: string }) {
  const id = useId();
  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const skills = String(data.get("skills") ?? "").trim();
    const introduction = String(data.get("introduction") ?? "").trim();
    const funFact = String(data.get("funFact") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Please add your name.";
    if (!emailPattern.test(email)) nextErrors.email = "That email address does not look complete.";
    if (skills.length < 10) nextErrors.skills = "A sentence or two about what you can do.";
    if (introduction.length < 20) nextErrors.introduction = "A short introduction, in your own words.";
    if (funFact.length < 3) nextErrors.funFact = "One thing that is fun or unexpected about you.";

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
        body: JSON.stringify({ name, email, skills, introduction, funFact, website }),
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
      setState({
        status: "success",
        message:
          payload.message ??
          "Your introduction is on its way. You will get a reply at the address you gave.",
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
      <div className="grid gap-6 sm:grid-cols-2">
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
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-skills`}>
          Your skills
        </label>
        <textarea
          id={`${id}-skills`}
          name="skills"
          rows={3}
          placeholder="Languages, tools, subjects, or whatever you are good at."
          className="field__control"
          aria-invalid={error("skills") ? true : undefined}
          aria-describedby={error("skills") ? `${id}-skills-error` : `${id}-skills-hint`}
        />
        {error("skills") ? (
          <p id={`${id}-skills-error`} className="field__error">
            {error("skills")}
          </p>
        ) : (
          <p id={`${id}-skills-hint`} className="field__hint">
            A brief description is enough. No list of certifications.
          </p>
        )}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-introduction`}>
          Introduction
        </label>
        <textarea
          id={`${id}-introduction`}
          name="introduction"
          rows={5}
          placeholder="Who you are, what you want to work on, and why this lab."
          className="field__control"
          aria-invalid={error("introduction") ? true : undefined}
          aria-describedby={error("introduction") ? `${id}-introduction-error` : undefined}
        />
        {error("introduction") ? (
          <p id={`${id}-introduction-error`} className="field__error">
            {error("introduction")}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`${id}-funFact`}>
          Something fun about you
        </label>
        <textarea
          id={`${id}-funFact`}
          name="funFact"
          rows={2}
          placeholder="A hobby, a strange fact you know, a thing you built for no reason."
          className="field__control"
          aria-invalid={error("funFact") ? true : undefined}
          aria-describedby={error("funFact") ? `${id}-funFact-error` : `${id}-funFact-hint`}
        />
        {error("funFact") ? (
          <p id={`${id}-funFact-error`} className="field__error">
            {error("funFact")}
          </p>
        ) : (
          <p id={`${id}-funFact-hint`} className="field__hint">
            The part that would not fit on a CV.
          </p>
        )}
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
