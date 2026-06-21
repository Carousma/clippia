import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="mb-8 flex items-start justify-between">
      <div>
        <div className="font-display text-[30px] font-semibold tracking-tight">
          {title}
        </div>
        <div className="mt-1 text-sm text-muted">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}
