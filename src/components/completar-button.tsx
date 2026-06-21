"use client";

import { useTransition } from "react";
import { IconCheck } from "@tabler/icons-react";
import { marcarCompletado } from "@/app/(app)/actions";

export function CompletarButton({ compromisoId }: { compromisoId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => marcarCompletado(compromisoId))}
      title="Marcar como completado"
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-line text-muted transition-colors hover:border-sage-bright hover:text-sage-bright disabled:opacity-50"
    >
      <IconCheck size={14} />
    </button>
  );
}
