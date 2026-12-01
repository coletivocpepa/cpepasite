import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNav from "@/components/MobileNav";
import TrackedLink from "@/components/TrackedLink";
import cpepaLogo from "@/assets/logos/CPEPA_LOGO_AZUL.png";

export const navItems = [
  { href: "#o-cpepa", label: "O CPEPA" },
  { href: "#a-escuta", label: "A Escuta" },
  { href: "#para-pais", label: "Para Pais" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#quem-somos", label: "Quem Somos" },
  { href: "#perguntas-frequentes", label: "Dúvidas" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/90 backdrop-blur">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <div className="container-site flex h-20 items-center justify-between gap-3">
        <Link
          href={isHome ? "#inicio" : "/#inicio"}
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <Image
            src={cpepaLogo}
            alt="CPEPA — Escuta de Pais de Autistas"
            priority
            unoptimized
            className="h-14 w-auto sm:h-16"
          />
        </Link>

        <nav className={`hidden flex-1 items-center ${isHome ? "justify-center" : "justify-end"} gap-4 xl:gap-5 lg:flex`} aria-label="Navegação principal">
          {isHome &&
            navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-xs font-medium text-brand-800 transition-colors hover:text-brand-600 xl:text-[13px]"
              >
                {item.label}
              </a>
            ))}
          <Link
            href="/blog"
            className="whitespace-nowrap text-xs font-medium text-brand-800 transition-colors hover:text-brand-600 xl:text-[13px]"
          >
            Blog
          </Link>
          <Link
            href="/ebook"
            className="whitespace-nowrap text-xs font-medium text-brand-800 transition-colors hover:text-brand-600 xl:text-[13px]"
          >
            E-book
          </Link>
          <TrackedLink
            href="/solicitar-escuta"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-800 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            Solicitar escuta
          </TrackedLink>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
