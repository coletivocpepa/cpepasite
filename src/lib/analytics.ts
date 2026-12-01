export type EventoFunil = "cta_solicitar_escuta" | "formulario_iniciado" | "solicitacao_concluida";

export function registrarEventoFunil(evento: EventoFunil) {
  if (typeof window === "undefined") return;
  void fetch("/api/analytics/evento", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ evento }),
    keepalive: true,
  }).catch(() => {
    // Analytics nunca deve interferir na experiência de solicitação.
  });
}
