"use client";

import { useTransition } from "react";
import { IconTrash } from "@tabler/icons-react";
import { eliminarCompromiso } from "@/app/(app)/compromisos/[id]/actions";
import { Button } from "./button";

export function EliminarButton({ compromisoId }: { compromisoId: string }) {
  const [pending, startTransition] = useTransition();

  function manejarClic() {
    if (!confirm("¿Borrar este compromiso? No se puede deshacer.")) return;
    startTransition(() => eliminarCompromiso(compromisoId));
  }

  return (
    <Button variant="ghost" type="button" disabled={pending} onClick={manejarClic}>
      <IconTrash size={16} />
      {pending ? "Borrando..." : "Borrar compromiso"}
    </Button>
  );
}
