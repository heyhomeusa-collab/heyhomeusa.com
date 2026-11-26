"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Send } from "lucide-react";
import { contactEmail } from "./site-content";

const divisions = [
  "General inquiry",
  "Mobile & Consumer Applications",
  "Global Partnerships Alliance & Academy",
  "Quantitative Finance & Algorithmic Systems",
  "Short-Term Property Management",
];

export function ContactForm() {
  const [draftRequested, setDraftRequested] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`HeyHome LLC inquiry — ${fields.get("division")}`);
    const message = String(fields.get("message")).trim().replace(/\r?\n/g, "\r\n");
    const body = encodeURIComponent(`Name: ${fields.get("name")}\r\nEmail: ${fields.get("email")}\r\n\r\n${message}`);

    setDraftRequested(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="card grid gap-5 p-6 sm:p-8" action={`mailto:${contactEmail}`} method="post" encType="text/plain" onSubmit={openDraft}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field">Name
          <input name="name" autoComplete="name" placeholder="Full name" required maxLength={120} />
        </label>
        <label className="field">Email
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </label>
      </div>
      <label className="field">Division
        <span className="relative">
          <select name="division" defaultValue="" required className="w-full appearance-none pr-10">
            <option value="" disabled>Select a division</option>
            {divisions.map((division) => <option key={division}>{division}</option>)}
          </select>
          <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
        </span>
      </label>
      <label className="field">Message
        <textarea name="message" rows={4} placeholder="Tell us how we can help" required maxLength={1000} />
      </label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <button type="submit" className="button button-primary gap-2"><Send aria-hidden="true" size={16} /> Open email draft</button>
        <noscript><a className="text-sm font-semibold text-cobalt underline" href={`mailto:${contactEmail}`}>Email HeyHome directly</a></noscript>
        <p role="status" className="text-sm text-slate-600">
          {draftRequested ? <>If your email app didn’t open, email <a className="font-semibold text-cobalt underline" href={`mailto:${contactEmail}`}>{contactEmail}</a> directly.</> : "Opens your default email app."}
        </p>
      </div>
    </form>
  );
}
