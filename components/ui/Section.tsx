import type { ReactNode } from "react";

/** Full-width band with the shared container, padding and divider. */
export function Section({
  id,
  tone = "ink",
  children,
  className = "",
}: {
  id?: string;
  tone?: "ink" | "wine";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-b border-signal/20 ${tone === "wine" ? "bg-wine" : "bg-ink"}`}
    >
      <div className={`mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24 ${className}`}>
        {children}
      </div>
    </section>
  );
}
