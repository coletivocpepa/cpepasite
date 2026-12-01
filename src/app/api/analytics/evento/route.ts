import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const EVENTOS_VALIDOS = new Set([
  "cta_solicitar_escuta",
  "formulario_iniciado",
  "solicitacao_concluida",
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const evento = typeof body?.evento === "string" ? body.evento : "";
    if (!EVENTOS_VALIDOS.has(evento)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const cookieStore = await cookies();
    const sessionId = cookieStore.get("cpepa_sid")?.value;
    if (!sessionId || !/^[0-9a-f-]{36}$/i.test(sessionId)) {
      return new Response(null, { status: 204 });
    }

    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.rpc("registrar_evento_funil", {
      p_evento: evento,
      p_session_id: sessionId,
    });
    if (error) {
      console.error("[analytics] Falha ao registrar evento:", error.message);
      return NextResponse.json({ ok: false }, { status: 503 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
