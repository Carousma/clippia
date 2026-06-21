import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-3">
      <div>
        <div className="font-display text-[22px] font-semibold tracking-tight sm:text-[30px]">
          {title}
        </div>
        <div className="mt-1 text-sm text-muted">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}
