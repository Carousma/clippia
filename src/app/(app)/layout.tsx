import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SessionProvider } from "@/lib/session-context";
import { Sidebar } from "@/components/sidebar";
import { obtenerEstadisticasEntregas } from "@/lib/data/compromisos";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: perfil } = await supabase
    .from("perfiles")
    .select("nombre")
    .eq("id", user.id)
    .single();

  if (!perfil?.nombre) redirect("/onboarding");

  const entregasATiempo = await obtenerEstadisticasEntregas(supabase);

  return (
    <SessionProvider nombre={perfil.nombre} email={user.email ?? ""}>
      <div className="flex min-h-screen">
        <Sidebar entregasATiempo={entregasATiempo} />
        <main className="mx-auto w-full max-w-[1180px] px-11 py-9">{children}</main>
      </div>
    </SessionProvider>
  );
}
