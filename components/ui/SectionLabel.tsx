/** Small mono eyebrow, e.g. "01 / THE BRIEFING". */
export function SectionLabel({ index, children }: { index?: string; children: string }) {
  return (
    <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-blush/70">
      {index && (
        <>
          {index} <span className="mx-2 text-blush/40">/</span>
        </>
      )}
      {children}
    </p>
  );
}
