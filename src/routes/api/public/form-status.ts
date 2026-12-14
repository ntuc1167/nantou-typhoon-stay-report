import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/form-status")({
  server: {
    handlers: {
      PUT: async ({ request }) => {
        const body = (await request.json()) as { is_open?: boolean };
        const isOpen = Boolean(body?.is_open);
        const { supabaseAdmin } = await import(
          "@/integrations/supabase/client.server"
        );
        const { error } = await supabaseAdmin
          .from("form_settings")
          .upsert({ id: 1, is_open: isOpen, updated_at: new Date().toISOString() });
        if (error) return new Response(error.message, { status: 500 });
        return Response.json({ ok: true, is_open: isOpen });
      },
    },
  },
});
