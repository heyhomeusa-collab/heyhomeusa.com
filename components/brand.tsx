import { House } from "lucide-react";

export function Brand() {
  return (
    <a href="/" className="inline-flex w-fit items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
      <span className="grid size-9 place-items-center rounded-lg bg-cobalt">
        <House aria-hidden="true" size={20} strokeWidth={2.2} />
      </span>
      <span>HeyHome <span className="text-slate-400">LLC</span></span>
    </a>
  );
}
