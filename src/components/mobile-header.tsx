import { IconPaperclip } from "@tabler/icons-react";

export function MobileHeader() {
  return (
    <header className="flex items-center gap-2.5 border-b border-ink-line bg-ink-soft px-4 py-3 md:hidden">
      <div className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-md bg-coral">
        <IconPaperclip size={15} stroke={2.4} className="text-ink" />
      </div>
      <div className="font-display text-[15px] font-semibold tracking-tight">ClippIA</div>
    </header>
  );
}
