import Link from "next/link";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-container">
        <Link href="/" className="logo">
           <span>Leque de Vagas</span>
        </Link>
        <nav className="navegacao">
          <Link href="/">Início</Link>
          <Link href="/vagas">Vagas</Link>
          <Link href="/vagas/nova">Publicar</Link>
          <Link href="/empresas">Empresas</Link>
          <Link href="/sobre">Sobre o Projeto</Link>
          <Link href="/contato">Contato</Link>
          {/* Um link estático, e não "Olá, Ana": ler a sessão aqui tornaria
              TODA rota do site dinâmica (ƒ). */}
          <Link href="/painel">Minha área</Link>
        </nav>
      </div>
    </header>
  );
}

