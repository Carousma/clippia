"use client";

export function Switch({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`relative h-[22px] w-[38px] shrink-0 rounded-full transition-colors ${
        on ? "bg-coral" : "bg-ink-line"
      }`}
    >
      <span
        className={`absolute top-[3px] h-4 w-4 rounded-full bg-paper transition-[left] ${
          on ? "left-[19px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}
