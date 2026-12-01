import Image from "next/image";
import heroImage from "@/assets/images/banner-hero.webp";
import TrackedLink from "@/components/TrackedLink";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[620px] overflow-hidden bg-brand-950 text-white sm:min-h-[680px]"
    >
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Sobreposição azul para integrar a fotografia à identidade visual e
          preservar o contraste dos textos e botões. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-brand-900/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950/80 via-brand-900/65 to-brand-900/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-brand-950/15"
      />

      <div className="container-site relative z-10 flex min-h-[620px] items-center py-20 sm:min-h-[680px] sm:py-24 lg:py-32">
        <div className="max-w-3xl text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand-200 uppercase">
            Coletivo Psicanalítico de{" "}
            <span className="text-accent">Escuta</span> de Pais de Autistas
          </p>

          <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Antes de cuidar, é preciso poder falar.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/95">
            O CPEPA oferece um espaço de escuta psicanalítica para mães e pais
            que desejam falar sobre aquilo que essa experiência produz em suas
            vidas.
          </p>

          <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row lg:justify-start">
            <TrackedLink
              href="/solicitar-escuta"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Solicitar escuta
            </TrackedLink>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Como funciona
            </a>
          </div>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/85">
            O primeiro passo é simples: informe como podemos falar com você e
            quando costuma ter disponibilidade.
          </p>

          <p className="mt-8 font-serif text-xl italic text-white/90">
            Quando todos perguntam pela criança, quem pergunta pelos pais?
          </p>
        </div>
      </div>
    </section>
  );
}
