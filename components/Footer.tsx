'use client';

export default function Footer() {
  return (
    <footer className="border-t border-brand-border px-6 md:px-12 lg:px-24 py-12">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span
            className="text-brand-white font-bold text-xl"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Walito&apos;s Way
          </span>
          <p className="text-brand-muted text-sm mt-1">
            All opinions are my own. Zero paid placements.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
          <span className="text-brand-muted text-sm">
            Updated regularly — check back often.
          </span>
        </div>

        <div className="text-brand-muted text-xs text-center md:text-right">
          <p>Built brutally. No fluff.</p>
          <p className="mt-1 opacity-50">© {new Date().getFullYear()} Walito&apos;s Way</p>
        </div>
      </div>
    </footer>
  );
}
