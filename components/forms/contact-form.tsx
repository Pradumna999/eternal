"use client";

import { useEffect, useId, useRef, useState } from "react";
import { careers } from "@/content/careers";
import { contactEmail } from "@/lib/site";

type State = {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
  fallbackMailto?: string;
};

type Errors = {
  name?: string;
  email?: string;
  age?: string;
  gender?: string;
  country?: string;
  nationality?: string;
  atWarCountry?: string;
  domains?: string;
  role?: string;
  institutionName?: string;
  institutionLocation?: string;
  major?: string;
  graduationYear?: string;
  skills?: string;
  introduction?: string;
  hobbies?: string;
  funFact?: string;
  linkedin?: string;
  github?: string;
  resume?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const urlPattern = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;
const MAX_RESUME_BYTES = 4 * 1024 * 1024;

const domainChoices = [
  {
    value: "Space Technology",
    label: "Space",
    detail: "Orbits, Kepler & Hubble, Exoplanets, Mars Terrain",
  },
  {
    value: "Science & Materials Discovery",
    label: "Science & Materials",
    detail: "Materials Discovery, Crystal Prediction, Research Tools",
  },
  {
    value: "AI & Machine Learning",
    label: "AI & ML",
    detail: "Applied Models & Independent AI Research",
  },
] as const;

const genderOptions = ["Man", "Woman"] as const;

const openCareerTitles = careers.filter((role) => role.status === "open").map((role) => role.title);
const extraRoleOptions = [
  "Open / Student & Independent Contributor",
  "Contributor — Astral",
  "Contributor — Chronos",
  "Contributor — Does LoRA repair what quantization breaks?",
  "Multiple Roles / Co-Builder",
];
const allRoleOptions = [...openCareerTitles, ...extraRoleOptions];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isAllowedResumeFile(file: File): boolean {
  const name = file.name.toLowerCase();
  const validExt = name.endsWith(".pdf") || name.endsWith(".docx");
  if (!validExt) return false;
  if (!file.type) return true;
  return (
    file.type === "application/pdf" ||
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    file.type === "application/octet-stream"
  );
}

export function ContactForm({
  submitLabel = "Send application & introduction",
}: {
  submitLabel?: string;
}) {
  const id = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [state, setState] = useState<State>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  const [gender, setGender] = useState("");
  const [atWarCountry, setAtWarCountry] = useState<"yes" | "no" | "">("");
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>(openCareerTitles[0] ?? "Open / Student & Independent Contributor");
  const [affiliationType, setAffiliationType] = useState<"student" | "independent">("student");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role")?.trim();
    if (!roleParam) return;

    const frame = window.requestAnimationFrame(() => {
      const matched = allRoleOptions.find(
        (option) => option.toLowerCase() === roleParam.toLowerCase(),
      );
      setSelectedRole(matched ?? roleParam);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function toggleDomain(value: string) {
    setSelectedDomains((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  }

  function handleResumeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResumeFile(null);
      setErrors((prev) => ({ ...prev, resume: undefined }));
      return;
    }

    if (!isAllowedResumeFile(file)) {
      event.target.value = "";
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Please upload a PDF (.pdf) or Word (.docx) file only.",
      }));
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      event.target.value = "";
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Resume must be 4 MB or smaller so it delivers reliably.",
      }));
      return;
    }

    setResumeFile(file);
    setErrors((prev) => ({ ...prev, resume: undefined }));
  }

  function clearResume() {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setErrors((prev) => ({ ...prev, resume: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);

    const name = String(raw.get("name") ?? "").trim();
    const email = String(raw.get("email") ?? "").trim();
    const ageRaw = String(raw.get("age") ?? "").trim();
    const country = String(raw.get("country") ?? "").trim();
    const nationality = String(raw.get("nationality") ?? "").trim();
    const institutionName = String(raw.get("institutionName") ?? "").trim();
    const institutionLocation = String(raw.get("institutionLocation") ?? "").trim();
    const major = String(raw.get("major") ?? "").trim();
    const graduationYear = String(raw.get("graduationYear") ?? "").trim();
    const skills = String(raw.get("skills") ?? "").trim();
    const introduction = String(raw.get("introduction") ?? "").trim();
    const hobbies = String(raw.get("hobbies") ?? "").trim();
    const funFact = String(raw.get("funFact") ?? "").trim();
    const phone = String(raw.get("phone") ?? "").trim();
    const linkedin = String(raw.get("linkedin") ?? "").trim();
    const github = String(raw.get("github") ?? "").trim();
    const website = String(raw.get("website") ?? "").trim();

    const nextErrors: Errors = {};
    const parsedAge = Number.parseInt(ageRaw, 10);

    if (name.length < 2) nextErrors.name = "Please add your full name.";
    if (!emailPattern.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!/^\d+$/.test(ageRaw) || parsedAge < 13 || parsedAge > 100) {
      nextErrors.age = "Please enter your age (13–100).";
    }
    if (!gender) nextErrors.gender = "Please select your gender.";
    if (country.length < 2) nextErrors.country = "Please enter your current country.";
    if (nationality.length < 2) nextErrors.nationality = "Please enter your current nationality.";
    if (!atWarCountry) nextErrors.atWarCountry = "Please select Yes or No.";
    if (selectedDomains.length === 0) {
      nextErrors.domains = "Choose at least one domain (Space, Science & Materials, or AI).";
    }
    if (!selectedRole) nextErrors.role = "Please choose the role you are interested in.";

    if (affiliationType === "student") {
      if (institutionName.length < 2) {
        nextErrors.institutionName = "Please enter your school, college, or university name.";
      }
      if (institutionLocation.length < 2) {
        nextErrors.institutionLocation = "Please enter the city and country of your institution.";
      }
      if (major.length < 2) {
        nextErrors.major = "Please enter your major or field of study.";
      }
      if (!/^\d{4}$/.test(graduationYear)) {
        nextErrors.graduationYear = "Please enter a 4-digit graduation year (e.g. 2027).";
      }
    }

    if (skills.length < 8) nextErrors.skills = "Tell us briefly about your skills or strengths.";
    if (introduction.length < 20) {
      nextErrors.introduction = "Write a short introduction about yourself (at least 20 characters).";
    }
    if (hobbies.length < 3) {
      nextErrors.hobbies = "Share at least one hobby or interest outside work.";
    }
    if (funFact.length < 3) {
      nextErrors.funFact = "Share one fun or unexpected thing about you.";
    }

    if (linkedin && !urlPattern.test(linkedin)) {
      nextErrors.linkedin = "Please enter a full URL starting with https://";
    }
    if (github && !urlPattern.test(github)) {
      nextErrors.github = "Please enter a full URL starting with https://";
    }
    if (resumeFile && !isAllowedResumeFile(resumeFile)) {
      nextErrors.resume = "Only PDF (.pdf) or DOCX (.docx) resumes are supported.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      if (first) {
        const target =
          document.getElementById(`${id}-${first}`) ??
          document.getElementById(`${id}-${first}-group`);
        target?.focus();
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const payload = new FormData();
    payload.set("name", name);
    payload.set("email", email);
    payload.set("age", String(parsedAge));
    payload.set("gender", gender);
    payload.set("country", country);
    payload.set("nationality", nationality);
    payload.set("atWarCountry", atWarCountry);
    payload.set("domains", JSON.stringify(selectedDomains));
    payload.set("role", selectedRole);
    payload.set("affiliationType", affiliationType);
    payload.set("institutionName", affiliationType === "student" ? institutionName : "");
    payload.set("institutionLocation", affiliationType === "student" ? institutionLocation : "");
    payload.set("major", affiliationType === "student" ? major : "");
    payload.set("graduationYear", affiliationType === "student" ? graduationYear : "");
    payload.set("skills", skills);
    payload.set("introduction", introduction);
    payload.set("hobbies", hobbies);
    payload.set("funFact", funFact);
    payload.set("phone", phone);
    payload.set("linkedin", linkedin);
    payload.set("github", github);
    payload.set("website", website);
    if (resumeFile) {
      payload.set("resume", resumeFile, resumeFile.name);
    }

    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });
      const result = (await response.json().catch(() => ({}))) as { message?: string };

      if (!response.ok) {
        const fallbackBody = [
          `Name: ${name} (${ageRaw}, ${gender})`,
          `Email: ${email}`,
          `Country: ${country} | Nationality: ${nationality} | Active war zone: ${atWarCountry}`,
          `Domains: ${selectedDomains.join(", ")}`,
          `Role: ${selectedRole}`,
          affiliationType === "student"
            ? `Institution: ${institutionName} (${institutionLocation}) — ${major}, Class of ${graduationYear}`
            : "Status: Independent / Not in school",
          `Skills: ${skills}`,
          `Introduction: ${introduction}`,
          `Hobbies & Interests: ${hobbies}`,
          `Something fun: ${funFact}`,
          phone ? `Phone: ${phone}` : "",
          linkedin ? `LinkedIn: ${linkedin}` : "",
          github ? `GitHub: ${github}` : "",
        ]
          .filter(Boolean)
          .join("\n");

        setState({
          status: "error",
          message:
            result.message ??
            `That did not send (HTTP ${response.status}). Please try again or email ${contactEmail} directly.`,
          fallbackMailto:
            response.status === 503
              ? `mailto:${contactEmail}?subject=${encodeURIComponent(
                  `Application: ${name} — ${selectedRole}`,
                )}&body=${encodeURIComponent(fallbackBody)}`
              : undefined,
        });
        return;
      }

      form.reset();
      setGender("");
      setAtWarCountry("");
      setSelectedDomains([]);
      setAffiliationType("student");
      clearResume();
      setState({
        status: "success",
        message:
          result.message ??
          "Your application and introduction have been sent directly to Eternal Labs. Expect a personal reply at your email.",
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

  const roleSelectOptions = allRoleOptions.includes(selectedRole)
    ? allRoleOptions
    : [selectedRole, ...allRoleOptions];

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-10" aria-describedby={`${id}-status`}>
      <p className="meta border-b border-twilight/70 pb-4">
        Fields marked <span className="text-foil">*</span> are required. LinkedIn, GitHub, phone
        number, and resume upload (PDF or DOCX) are optional.
      </p>

      {/* 01 · Identity & Location */}
      <fieldset className="grid gap-6">
        <legend className="data mb-2 text-foil/95 uppercase">01 · Identity &amp; Location</legend>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="field">
            <label className="field__label" htmlFor={`${id}-name`}>
              Full name <span className="text-foil">*</span>
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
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
              Email ID <span className="text-foil">*</span>
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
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

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="field">
            <label className="field__label" htmlFor={`${id}-age`}>
              Age <span className="text-foil">*</span>
            </label>
            <input
              id={`${id}-age`}
              name="age"
              type="number"
              min={13}
              max={100}
              inputMode="numeric"
              placeholder="e.g. 21"
              className="field__control"
              aria-invalid={error("age") ? true : undefined}
              aria-describedby={error("age") ? `${id}-age-error` : undefined}
            />
            {error("age") ? (
              <p id={`${id}-age-error`} className="field__error">
                {error("age")}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${id}-gender`}>
              Gender <span className="text-foil">*</span>
            </label>
            <select
              id={`${id}-gender`}
              name="gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className="field__control"
              aria-invalid={error("gender") ? true : undefined}
              aria-describedby={error("gender") ? `${id}-gender-error` : undefined}
            >
              <option value="">Select gender</option>
              {genderOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {error("gender") ? (
              <p id={`${id}-gender-error`} className="field__error">
                {error("gender")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="field">
            <label className="field__label" htmlFor={`${id}-country`}>
              Current country <span className="text-foil">*</span>
            </label>
            <input
              id={`${id}-country`}
              name="country"
              type="text"
              autoComplete="country-name"
              placeholder="Country you live in right now"
              className="field__control"
              aria-invalid={error("country") ? true : undefined}
              aria-describedby={error("country") ? `${id}-country-error` : undefined}
            />
            {error("country") ? (
              <p id={`${id}-country-error`} className="field__error">
                {error("country")}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${id}-nationality`}>
              Current nationality <span className="text-foil">*</span>
            </label>
            <input
              id={`${id}-nationality`}
              name="nationality"
              type="text"
              placeholder="Your nationality"
              className="field__control"
              aria-invalid={error("nationality") ? true : undefined}
              aria-describedby={error("nationality") ? `${id}-nationality-error` : undefined}
            />
            {error("nationality") ? (
              <p id={`${id}-nationality-error`} className="field__error">
                {error("nationality")}
              </p>
            ) : null}
          </div>
        </div>

        <div
          id={`${id}-atWarCountry-group`}
          tabIndex={-1}
          className="border border-twilight/75 bg-deep/45 p-4"
        >
          <p className="field__label text-starlight/90">
            Is your country currently actively at war? <span className="text-foil">*</span>
          </p>
          <p className="field__hint mt-1">
            This has nothing to do with recruitment — we ask solely out of human awareness.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            {(["no", "yes"] as const).map((choice) => (
              <label
                key={choice}
                className={`flex cursor-pointer items-center gap-2.5 border px-4 py-2 text-[0.9375rem] transition-colors ${
                  atWarCountry === choice
                    ? "border-foil bg-deep text-starlight"
                    : "border-twilight/80 text-dust hover:border-starlight/40"
                }`}
              >
                <input
                  type="radio"
                  name="atWarCountry"
                  value={choice}
                  checked={atWarCountry === choice}
                  onChange={() => setAtWarCountry(choice)}
                  className="accent-[#c9a45c]"
                />
                <span className="capitalize">{choice}</span>
              </label>
            ))}
          </div>
          {error("atWarCountry") ? (
            <p className="field__error mt-2">{error("atWarCountry")}</p>
          ) : null}
        </div>
      </fieldset>

      {/* 02 · Current Institution or Independent */}
      <fieldset className="grid gap-6 border-t border-twilight/70 pt-8">
        <legend className="data mb-2 text-foil/95 uppercase">
          02 · Academic or Independent Status
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setAffiliationType("student")}
            aria-pressed={affiliationType === "student"}
            className={`border p-4 text-left transition-colors ${
              affiliationType === "student"
                ? "border-foil bg-deep/90 text-starlight"
                : "border-twilight/75 bg-deep/30 text-dust hover:border-starlight/40"
            }`}
          >
            <span className="block text-[0.9375rem] font-semibold">
              In School, College, or University
            </span>
            <span className="mt-1 block text-[0.8125rem] text-dust">
              High school (Science/Commerce/Arts), B.Tech, B.Sc, B.Com, B.A., Master&apos;s, PhD, BBA, MBA, MCA
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAffiliationType("independent")}
            aria-pressed={affiliationType === "independent"}
            className={`border p-4 text-left transition-colors ${
              affiliationType === "independent"
                ? "border-foil bg-deep/90 text-starlight"
                : "border-twilight/75 bg-deep/30 text-dust hover:border-starlight/40"
            }`}
          >
            <span className="block text-[0.9375rem] font-semibold">
              Independent / Not in School or College
            </span>
            <span className="mt-1 block text-[0.8125rem] text-dust">
              Working professional, independent researcher, or independent innovator
            </span>
          </button>
        </div>

        {affiliationType === "student" ? (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="field">
              <label className="field__label" htmlFor={`${id}-institutionName`}>
                Institution name <span className="text-foil">*</span>
              </label>
              <input
                id={`${id}-institutionName`}
                name="institutionName"
                type="text"
                placeholder="University, college, or school name"
                className="field__control"
                aria-invalid={error("institutionName") ? true : undefined}
                aria-describedby={
                  error("institutionName") ? `${id}-institutionName-error` : undefined
                }
              />
              {error("institutionName") ? (
                <p id={`${id}-institutionName-error`} className="field__error">
                  {error("institutionName")}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor={`${id}-institutionLocation`}>
                Location of institution <span className="text-foil">*</span>
              </label>
              <input
                id={`${id}-institutionLocation`}
                name="institutionLocation"
                type="text"
                placeholder="City, Country"
                className="field__control"
                aria-invalid={error("institutionLocation") ? true : undefined}
                aria-describedby={
                  error("institutionLocation") ? `${id}-institutionLocation-error` : undefined
                }
              />
              {error("institutionLocation") ? (
                <p id={`${id}-institutionLocation-error`} className="field__error">
                  {error("institutionLocation")}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor={`${id}-major`}>
                Major / Field of study <span className="text-foil">*</span>
              </label>
              <input
                id={`${id}-major`}
                name="major"
                type="text"
                placeholder="e.g. Physics, Mathematics, Commerce, Arts, CS, Aerospace, Design"
                className="field__control"
                aria-invalid={error("major") ? true : undefined}
                aria-describedby={error("major") ? `${id}-major-error` : undefined}
              />
              {error("major") ? (
                <p id={`${id}-major-error`} className="field__error">
                  {error("major")}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label className="field__label" htmlFor={`${id}-graduationYear`}>
                Graduation year <span className="text-foil">*</span>
              </label>
              <input
                id={`${id}-graduationYear`}
                name="graduationYear"
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="e.g. 2027"
                className="field__control"
                aria-invalid={error("graduationYear") ? true : undefined}
                aria-describedby={
                  error("graduationYear") ? `${id}-graduationYear-error` : undefined
                }
              />
              {error("graduationYear") ? (
                <p id={`${id}-graduationYear-error`} className="field__error">
                  {error("graduationYear")}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <p className="border-l border-foil/50 pl-4 text-[0.9375rem] text-starlight/85">
            Selected <span className="text-foil">Independent</span> — tell us about your past
            ventures, research, or work in your introduction below.
          </p>
        )}
      </fieldset>

      {/* 03 · Frontiers & Role */}
      <fieldset className="grid gap-6 border-t border-twilight/70 pt-8">
        <legend className="data mb-2 text-foil/95 uppercase">03 · Domains &amp; Role</legend>

        <div id={`${id}-domains-group`} tabIndex={-1}>
          <p className="field__label text-starlight/90">
            Which domain(s) do you want to work in? <span className="text-foil">*</span>
          </p>
          <p className="field__hint mt-1">Select one or more frontiers.</p>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {domainChoices.map((domain) => {
              const checked = selectedDomains.includes(domain.value);
              return (
                <label
                  key={domain.value}
                  className={`flex cursor-pointer flex-col justify-between border p-3.5 transition-colors ${
                    checked
                      ? "border-foil bg-deep/90 text-starlight"
                      : "border-twilight/80 bg-deep/30 text-dust hover:border-starlight/40"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[0.9375rem] font-semibold text-starlight">
                      {domain.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDomain(domain.value)}
                      className="h-4 w-4 accent-[#c9a45c]"
                    />
                  </span>
                  <span className="mt-2 text-[0.78rem] leading-snug text-dust">
                    {domain.detail}
                  </span>
                </label>
              );
            })}
          </div>
          {error("domains") ? <p className="field__error mt-2">{error("domains")}</p> : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${id}-role`}>
            Role you want to work for <span className="text-foil">*</span>
          </label>
          <select
            id={`${id}-role`}
            name="role"
            value={selectedRole}
            onChange={(event) => setSelectedRole(event.target.value)}
            className="field__control"
            aria-invalid={error("role") ? true : undefined}
            aria-describedby={error("role") ? `${id}-role-error` : undefined}
          >
            {roleSelectOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error("role") ? (
            <p id={`${id}-role-error`} className="field__error">
              {error("role")}
            </p>
          ) : null}
        </div>
      </fieldset>

      {/* 04 · Skills, Story, Hobbies & Optional Resume */}
      <fieldset className="grid gap-6 border-t border-twilight/70 pt-8">
        <legend className="data mb-2 text-foil/95 uppercase">
          04 · Your Skills, Story, Hobbies &amp; Resume
        </legend>

        <div className="field">
          <label className="field__label" htmlFor={`${id}-skills`}>
            Your skills <span className="text-foil">*</span>
          </label>
          <textarea
            id={`${id}-skills`}
            name="skills"
            rows={3}
            placeholder="Languages, frameworks, orbital math, physics, market strategy, research tools, or anything you are skilled at."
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
              Tell us what you can build, research, or lead today.
            </p>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${id}-introduction`}>
            Introduction about yourself <span className="text-foil">*</span>
          </label>
          <textarea
            id={`${id}-introduction`}
            name="introduction"
            rows={5}
            placeholder="Who you are, what draws your heart to Space, Science, or AI, and what you want to build with Eternal Labs."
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

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="field">
            <label className="field__label" htmlFor={`${id}-hobbies`}>
              Interests &amp; hobbies <span className="text-foil">*</span>
            </label>
            <textarea
              id={`${id}-hobbies`}
              name="hobbies"
              rows={3}
              placeholder="Stargazing, music, chess, robotics, writing, sports, reading..."
              className="field__control"
              aria-invalid={error("hobbies") ? true : undefined}
              aria-describedby={error("hobbies") ? `${id}-hobbies-error` : `${id}-hobbies-hint`}
            />
            {error("hobbies") ? (
              <p id={`${id}-hobbies-error`} className="field__error">
                {error("hobbies")}
              </p>
            ) : (
              <p id={`${id}-hobbies-hint`} className="field__hint">
                Having a hobby is great — we love rounded humans.
              </p>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${id}-funFact`}>
              Something fun about you <span className="text-foil">*</span>
            </label>
            <textarea
              id={`${id}-funFact`}
              name="funFact"
              rows={3}
              placeholder="A strange fact you know, a midnight experiment, or a wild goal."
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
                The spark that would never fit on a traditional CV.
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <div className="field">
            <label className="field__label" htmlFor={`${id}-phone`}>
              Phone number (optional)
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 000 0000"
              className="field__control"
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${id}-linkedin`}>
              LinkedIn URL (optional)
            </label>
            <input
              id={`${id}-linkedin`}
              name="linkedin"
              type="url"
              placeholder="https://linkedin.com/in/..."
              className="field__control"
              aria-invalid={error("linkedin") ? true : undefined}
              aria-describedby={error("linkedin") ? `${id}-linkedin-error` : undefined}
            />
            {error("linkedin") ? (
              <p id={`${id}-linkedin-error`} className="field__error">
                {error("linkedin")}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${id}-github`}>
              GitHub URL (optional)
            </label>
            <input
              id={`${id}-github`}
              name="github"
              type="url"
              placeholder="https://github.com/..."
              className="field__control"
              aria-invalid={error("github") ? true : undefined}
              aria-describedby={error("github") ? `${id}-github-error` : undefined}
            />
            {error("github") ? (
              <p id={`${id}-github-error`} className="field__error">
                {error("github")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="border border-twilight/80 bg-deep/45 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <label className="field__label text-starlight/90" htmlFor={`${id}-resume`}>
                Resume upload (optional · PDF or DOCX only)
              </label>
              <p className="field__hint mt-0.5">
                Uploading a resume is a plus point, though never required. Max 4 MB.
              </p>
            </div>
            {resumeFile ? (
              <button
                type="button"
                onClick={clearResume}
                className="link text-[0.8125rem]"
              >
                Remove file
              </button>
            ) : null}
          </div>

          <input
            ref={fileInputRef}
            id={`${id}-resume`}
            name="resume"
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleResumeChange}
            className="mt-3 block w-full text-[0.875rem] text-dust file:mr-4 file:cursor-pointer file:border file:border-twilight file:bg-deep file:px-3.5 file:py-2 file:text-[0.8125rem] file:text-starlight hover:file:border-foil"
            aria-invalid={error("resume") ? true : undefined}
            aria-describedby={error("resume") ? `${id}-resume-error` : undefined}
          />

          {resumeFile ? (
            <p className="data mt-2 text-foil/95">
              Attached: {resumeFile.name} ({formatFileSize(resumeFile.size)})
            </p>
          ) : null}
          {error("resume") ? (
            <p id={`${id}-resume-error`} className="field__error mt-2">
              {error("resume")}
            </p>
          ) : null}
        </div>
      </fieldset>

      {/* Honeypot: a person never fills this in. */}
      <div className="field field--honeypot" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-5 border-t border-twilight/70 pt-6">
        <button type="submit" className="btn btn--primary" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Sending everything…" : submitLabel}
        </button>
        <p className="meta max-w-[44ch]">
          One click sends your complete introduction and optional resume directly to{" "}
          <span className="text-starlight/85">{contactEmail}</span>.
        </p>
      </div>

      <div
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        className={`text-[0.9375rem] leading-relaxed ${
          state.status === "error" ? "text-[#e8c3b5]" : "text-foil/95"
        }`}
      >
        {state.message ? <p>{state.message}</p> : null}
        {state.fallbackMailto ? (
          <p className="mt-2">
            <a href={state.fallbackMailto} className="link">
              Open pre-filled email in your mail app &rarr;
            </a>
          </p>
        ) : null}
      </div>
    </form>
  );
}
