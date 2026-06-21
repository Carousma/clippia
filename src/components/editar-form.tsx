"use client";

import { useActionState } from "react";
import { actualizarCompromiso, type EstadoEdicion } from "@/app/(app)/compromisos/[id]/actions";
import { Button } from "./button";
import { FormRow, fieldClass } from "./field";
import type { Curso } from "@/lib/types";

const ESTADO_INICIAL: EstadoEdicion = { mensaje: "" };

interface EditarFormProps {
  compromisoId: string;
  cursoIdActual: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  hora: string;
  cursos: Curso[];
}

export function EditarForm({
  compromisoId,
  cursoIdActual,
  titulo,
  descripcion,
  fecha,
  hora,
  cursos,
}: EditarFormProps) {
  const actualizarConId = actualizarCompromiso.bind(null, compromisoId);
  const [estado, formAction, enviando] = useActionState(actualizarConId, ESTADO_INICIAL);

  return (
    <form action={formAction}>
      <FormRow label="Curso">
        <select name="cursoId" defaultValue={cursoIdActual} className={fieldClass}>
          {cursos.map((curso) => (
            <option key={curso.id} value={curso.id}>
              {curso.nombre}
            </option>
          ))}
        </select>
      </FormRow>

      <FormRow label="Título de la entrega">
        <input name="titulo" type="text" defaultValue={titulo} className={fieldClass} />
      </FormRow>

      <div className="grid grid-cols-2 gap-3">
        <FormRow label="Fecha límite">
          <input name="fecha" type="date" defaultValue={fecha} className={fieldClass} />
        </FormRow>
        <FormRow label="Hora límite">
          <input name="hora" type="time" defaultValue={hora} className={fieldClass} />
        </FormRow>
      </div>

      <FormRow label="Descripción">
        <textarea
          name="descripcion"
          rows={4}
          defaultValue={descripcion}
          className={fieldClass}
        />
      </FormRow>

      {estado.mensaje ? (
        <div className="mb-3.5 text-[12.5px] text-coral">{estado.mensaje}</div>
      ) : null}

      <Button type="submit" disabled={enviando}>
        {enviando ? "Guardando..." : "Guardar cambios"}
      </Button>
    </form>
  );
}
