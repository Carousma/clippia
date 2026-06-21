import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SessionProvider } from "@/lib/session-context";
import { Sidebar } from "@/components/sidebar";
import { MobileHeader } from "@/components/mobile-header";
import { MobileNav } from "@/components/mobile-nav";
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
      <div className="flex min-h-screen flex-col md:flex-row">
        <MobileHeader />
        <Sidebar entregasATiempo={entregasATiempo} />
        <main className="mx-auto w-full max-w-[1180px] px-4 py-6 pb-20 md:px-11 md:py-9 md:pb-9">
          {children}
        </main>
        <MobileNav />
      </div>
    </SessionProvider>
  );
}
