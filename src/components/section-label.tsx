export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3.5 flex items-center gap-2 text-xs tracking-wide text-muted uppercase">
      {children}
      <span className="h-px flex-1 bg-ink-line" />
    </div>
  );
}
