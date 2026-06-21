import type { MensajeChat } from "@/lib/types";

export function ChatMessage({ mensaje }: { mensaje: MensajeChat }) {
  if (mensaje.autor === "usuario") {
    return (
      <div className="self-end max-w-[78%] rounded-[10px] rounded-br-[3px] bg-coral px-[15px] py-3 text-[13.5px] leading-[1.55] font-medium text-ink">
        {mensaje.texto}
      </div>
    );
  }

  return (
    <div className="self-start max-w-[78%] rounded-[10px] rounded-bl-[3px] border border-ink-line bg-ink px-[15px] py-3 text-[13.5px] leading-[1.55]">
      <div className="mb-1.5 text-[10.5px] font-semibold tracking-wide text-coral uppercase">
        ClippIA
      </div>
      {mensaje.texto}
    </div>
  );
}
