import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="section">
      <div className="shell max-w-[880px]">
        <p className="eyebrow text-cobalt">HeyHome LLC</p>
        <h1 className="section-title !text-4xl sm:!text-5xl">{title}</h1>
        <p className="mt-4 text-sm font-semibold text-slate-600"><time dateTime="2026-11-26">November 26, 2026</time></p>
        <div className="legal-copy mt-8">{children}</div>
      </div>
    </article>
  );
}
