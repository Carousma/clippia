import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Panel({ title, description, children, className = "" }: PanelProps) {
  return (
    <div className={`rounded-2xl border border-ink-line bg-ink-soft p-[26px] ${className}`}>
      <div className="font-display mb-1.5 text-[17px] font-semibold">{title}</div>
      {description ? <div className="mb-5 text-[13px] text-muted">{description}</div> : null}
      {children}
    </div>
  );
}
