import {
  IconLayoutGrid,
  IconUpload,
  IconMessageCircle,
  IconBell,
  type Icon,
} from "@tabler/icons-react";

export interface NavItem {
  href: string;
  label: string;
  icon: Icon;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Próximas entregas", icon: IconLayoutGrid },
  { href: "/subir", label: "Subir compromisos", icon: IconUpload },
  { href: "/asistente", label: "Asistente IA", icon: IconMessageCircle },
  { href: "/notificaciones", label: "Notificaciones", icon: IconBell },
];
