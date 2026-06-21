import type { ReactNode } from "react";

export const fieldClass =
  "w-full rounded-[6px] border border-ink-line bg-ink px-3 py-2.5 text-[13.5px] text-paper outline-none focus:border-coral";

export function FormRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-3.5">
      <label className="mb-1.5 block text-[12.5px] text-muted">{label}</label>
      {children}
    </div>
  );
}
