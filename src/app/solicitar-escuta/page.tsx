import type { Metadata } from "next";
import Decor from "@/components/Decor";
import SolicitarEscutaForm from "@/app/solicitar-escuta/SolicitarEscutaForm";

export const metadata: Metadata = {
  title: "Solicitar Escuta",
  description:
    "Dê o primeiro passo para solicitar uma escuta psicanalítica no CPEPA. Formulário simples e primeiro contato sem compromisso.",
};

const passos = [
  {
    titulo: "Você envia",
    texto:
      "Preenche um formulário simples com seus dados e o melhor horário para começar.",
  },
  {
    titulo: "O CPEPA recebe",
    texto:
      "Sua solicitação chega diretamente ao coletivo, com o cuidado e o sigilo que a escuta exige.",
  },
  {
    titulo: "A indicação",
    texto:
      "A partir da sua disponibilidade, o CPEPA indica uma psicanalista ou um psicanalista do coletivo.",
  },
  {
    titulo: "O primeiro encontro",
    texto:
      "Um espaço para começar a falar — sem culpa e sem respostas prontas, com valor simbólico.",
  },
];

export default function SolicitarEscutaPage() {
  return (
    <section className="relative section-padding">
      <Decor variant="section" />
      <div className="container-site relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Solicitar escuta</p>
          <h1 className="section-title mt-4">Quero ser escutado</h1>

          <div className="section-lead mt-6 space-y-5">
            <p>
              Este é o primeiro passo para encontrar um espaço de escuta.
              Você não precisa explicar tudo agora. Basta deixar seus dados e indicar um dia, um horário de início e a modalidade que prefere.
            </p>
            <p>
              O CPEPA recebe sua solicitação e entra em contato para conversar sobre os próximos passos. Sem compromisso nesta primeira etapa.
            </p>
          </div>

          <ol className="mt-10 space-y-6">
            {passos.map((passo, index) => (
              <li key={passo.titulo} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 font-serif text-lg font-semibold text-brand-700"
                >
                  {index + 1}
                </span>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-brand-950">
                    {passo.titulo}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-brand-900/80">
                    {passo.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <SolicitarEscutaForm />
      </div>
    </section>
  );
}