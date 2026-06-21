"use client";

import { useActionState, useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import { crearCompromiso, type EstadoCompromiso } from "@/app/(app)/subir/actions";
import { Button } from "./button";
import { FormRow, fieldClass } from "./field";
import type { Curso } from "@/lib/types";

const ESTADO_INICIAL: EstadoCompromiso = { mensaje: "" };
const VALOR_CURSO_NUEVO = "__nuevo__";

export function ManualForm({ cursos }: { cursos: Curso[] }) {
  const [estado, formAction, enviando] = useActionState(crearCompromiso, ESTADO_INICIAL);
  const [cursoSeleccionado, setCursoSeleccionado] = useState(
    cursos.length > 0 ? cursos[0].id : VALOR_CURSO_NUEVO,
  );
  const creandoCurso = cursoSeleccionado === VALOR_CURSO_NUEVO;

  return (
    <form action={formAction}>
      <FormRow label="Curso">
        <select
          value={cursoSeleccionado}
          onChange={(event) => setCursoSeleccionado(event.target.value)}
          className={fieldClass}
        >
          {cursos.map((curso) => (
            <option key={curso.id} value={curso.id}>
              {curso.nombre}
            </option>
          ))}
          <option value={VALOR_CURSO_NUEVO}>+ Crear curso nuevo</option>
        </select>
        <input type="hidden" name="cursoId" value={creandoCurso ? "" : cursoSeleccionado} />
      </FormRow>

      {creandoCurso ? (
        <FormRow label="Nombre del curso nuevo">
          <input
            name="cursoNuevo"
            type="text"
            placeholder="Ej. Bases de datos"
            className={fieldClass}
          />
        </FormRow>
      ) : null}

      <FormRow label="Título de la entrega">
        <input
          name="titulo"
          type="text"
          placeholder="Ej. Taller de consultas SQL avanzadas"
          className={fieldClass}
        />
      </FormRow>

      <div className="grid grid-cols-2 gap-3">
        <FormRow label="Fecha límite">
          <input name="fecha" type="date" className={fieldClass} />
        </FormRow>
        <FormRow label="Hora límite">
          <input name="hora" type="time" className={fieldClass} />
        </FormRow>
      </div>

      <FormRow label="Descripción">
        <textarea
          name="descripcion"
          rows={4}
          placeholder="Detalles, requisitos, formato de entrega..."
          className={fieldClass}
        />
      </FormRow>

      {estado.mensaje ? (
        <div className="mb-3.5 text-[12.5px] text-coral">{estado.mensaje}</div>
      ) : null}

      <Button type="submit" disabled={enviando}>
        <IconPlus size={16} />
        {enviando ? "Agregando..." : "Agregar compromiso"}
      </Button>
    </form>
  );
}
