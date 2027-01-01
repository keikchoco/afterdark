import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-wine">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-8 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <span className="font-display text-2xl font-bold text-blush">SOL SOCIETY</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-blush/70">
          After dark <span className="mx-2">/</span> One code. One match.
        </span>
        <nav className="flex gap-5 font-mono text-[10px] uppercase tracking-widest text-blush/70">
          <Link href="/privacy" className="transition-colors hover:text-blush">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-blush">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
