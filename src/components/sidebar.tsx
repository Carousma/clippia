"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconLayoutGrid,
  IconUpload,
  IconMessageCircle,
  IconBell,
  IconPaperclip,
} from "@tabler/icons-react";

const navItems = [
  { href: "/", label: "Próximas entregas", icon: IconLayoutGrid },
  { href: "/subir", label: "Subir compromisos", icon: IconUpload },
  { href: "/asistente", label: "Asistente IA", icon: IconMessageCircle },
  { href: "/notificaciones", label: "Notificaciones", icon: IconBell },
];

interface SidebarProps {
  entregasATiempo: { aTiempo: number; total: number };
}

export function Sidebar({ entregasATiempo }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex w-[240px] shrink-0 flex-col gap-9 border-r border-ink-line bg-ink-soft px-5 py-7">
      <div className="flex items-center gap-2.5">
        <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg bg-coral">
          <IconPaperclip size={18} stroke={2.4} className="text-ink" />
        </div>
        <div>
          <div className="font-display text-[18px] font-semibold tracking-tight">
            ClippIA
          </div>
          <div className="text-[11px] text-muted">Asistente académico</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-coral/12 text-paper"
                  : "text-muted hover:bg-white/4 hover:text-paper"
              }`}
            >
              <Icon size={18} className={active ? "text-coral" : ""} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[10px] border border-ink-line bg-ink p-3.5">
        <div className="mb-1.5 text-[11px] tracking-wide text-muted uppercase">
          Entregas a tiempo
        </div>
        <div className="font-mono text-[22px] font-semibold text-sage-bright">
          {entregasATiempo.aTiempo} / {entregasATiempo.total}
        </div>
      </div>
    </aside>
  );
}
