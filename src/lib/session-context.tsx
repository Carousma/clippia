"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "./supabase/client";

interface SessionContextValue {
  nombre: string;
  email: string;
  cerrarSesion: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({
  nombre,
  email,
  children,
}: {
  nombre: string;
  email: string;
  children: ReactNode;
}) {
  const router = useRouter();

  async function cerrarSesion() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <SessionContext.Provider value={{ nombre, email, cerrarSesion }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession debe usarse dentro de un SessionProvider");
  return ctx;
}
