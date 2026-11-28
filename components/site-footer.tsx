import { Brand } from "./brand";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="shell flex flex-col justify-between gap-7 py-8 sm:flex-row sm:items-center">
        <Brand />
        <p className="text-sm">© 2026 Hey Homes LLC. All rights reserved.</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <a href="/privacy/" className="hover:text-white">Privacy Policy</a>
          <a href="/terms/" className="hover:text-white">Terms of Use</a>
        </nav>
      </div>
    </footer>
  );
}
