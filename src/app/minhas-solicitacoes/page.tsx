import MinhasSolicitacoesContent from "./MinhasSolicitacoesContent";

export default function MinhasSolicitacoesPage() {
  return (
    <section className="py-16">
      <div className="container-site mx-auto px-4 max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="font-serif text-3xl font-semibold text-brand-950">
            Minhas SolicitaÃ§Ãµes
          </h1>
          <p className="mt-3 leading-relaxed text-brand-900/80">
            Acompanhe o status das suas solicitaÃ§Ãµes de escuta e veja os
            psicanalistas indicados.
          </p>
        </header>
        <MinhasSolicitacoesContent />
      </div>
    </section>
  );
}