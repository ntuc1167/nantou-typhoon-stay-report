import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/state")({
  server: {
    handlers: {
      GET: async () => {
        const { supabaseAdmin } = await import(
          "@/integrations/supabase/client.server"
        );
        const [regs, setting] = await Promise.all([
          supabaseAdmin
            .from("registrations")
            .select("*")
            .order("created_at", { ascending: false }),
          supabaseAdmin
            .from("form_settings")
            .select("is_open")
            .eq("id", 1)
            .maybeSingle(),
        ]);
        return Response.json({
          registrations: regs.data ?? [],
          is_open: setting.data?.is_open ?? true,
        });
      },
    },
  },
});
