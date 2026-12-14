import { createFileRoute } from "@tanstack/react-router";

type Reg = {
  id?: number;
  township: string;
  school: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  stay_count: number;
  reason?: string;
  stay_source?: string;
  supplies_water?: string;
  supplies_food?: string;
  supplies_lighting?: string;
  created_at?: string;
};

export const Route = createFileRoute("/api/public/registrations/bulk")({
  server: {
    handlers: {
      PUT: async ({ request }) => {
        const body = (await request.json()) as { registrations: Reg[] };
        const list = Array.isArray(body?.registrations) ? body.registrations : [];
        const { supabaseAdmin } = await import(
          "@/integrations/supabase/client.server"
        );
        // Wipe & replace to mirror localStorage semantics of the source app.
        await supabaseAdmin.from("registrations").delete().gte("id", 0);
        if (list.length === 0) return Response.json({ ok: true, data: [] });
        const rows = list.map((r) => ({
          township: String(r.township ?? ""),
          school: String(r.school ?? ""),
          name: String(r.name ?? ""),
          title: String(r.title ?? ""),
          phone: String(r.phone ?? ""),
          email: String(r.email ?? ""),
          stay_count: Number(r.stay_count ?? 0),
          reason: String(r.reason ?? ""),
          stay_source: String(r.stay_source ?? ""),
          supplies_water: String(r.supplies_water ?? ""),
          supplies_food: String(r.supplies_food ?? ""),
          supplies_lighting: String(r.supplies_lighting ?? ""),
          created_at: r.created_at ?? new Date().toISOString(),
        }));
        const { data, error } = await supabaseAdmin
          .from("registrations")
          .insert(rows)
          .select("*");
        if (error) return new Response(error.message, { status: 500 });
        return Response.json({ ok: true, data });
      },
    },
  },
});
