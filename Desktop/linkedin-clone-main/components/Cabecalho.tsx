import Link from "next/link";
import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="border-b border-borda">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
        <Link href="/" className="font-bold text-principal no-underline">
          Leque de Vagas
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <MenuLink href="/">Início</MenuLink>
          <MenuLink href="/vagas">Vagas</MenuLink>
          <MenuLink href="/vagas/nova">Publicar</MenuLink>
          <MenuLink href="/empresas">Empresas</MenuLink>
          <MenuLink href="/sobre">Sobre</MenuLink>
          <MenuLink href="/contato">Contato</MenuLink>
          {/* Um link estático, e não "Olá, Ana": ler a sessão aqui tornaria
              TODA rota do site dinâmica (ƒ). */}
          <MenuLink href="/painel">Minha área</MenuLink>
        </nav>
      </div>
    </header>
  );
}
