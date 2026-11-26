"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { navigation } from "./site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-5">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} className="text-sm font-semibold text-slate-300 transition hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="button button-primary hidden min-h-10 px-4 lg:inline-flex">Get in Touch</a>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="grid size-11 place-items-center rounded-lg border border-white/20 lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="border-t border-white/10 lg:!hidden">
        <div className="shell grid gap-1 py-4">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`/#${id}`} className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-white/10" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="/#contact" className="button button-primary mt-2 w-fit" onClick={() => setOpen(false)}>Get in Touch</a>
        </div>
      </nav>
    </header>
  );
}
