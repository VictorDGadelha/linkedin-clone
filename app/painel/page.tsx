import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioAtual } from "@/lib/sessao";
import { buscarEmpresa } from "@/lib/api";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { sair } from "./acoes";

export const metadata: Metadata = {
  title: "Minha área · Leque de Vagas",
};

export default async function Painel() {
  const quem = await usuarioAtual();

  /* O proxy já barrou quem não tem crachá. Isto cobre o outro caso:
     crachá válido de alguém que não existe mais no banco. */
  if (!quem) redirect("/entrar");

  const empresa = quem.empresaSlug
    ? await buscarEmpresa(quem.empresaSlug)
    : undefined;

  return (
    <section className="card-conteudo">
      <h1 className="titulo-secao">Olá, {quem.nome}</h1>

      <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
        {quem.papel === "empresa" ? (
          <>
            Você publica pela{" "}
            <strong>{empresa?.nome ?? quem.empresaSlug}</strong>.{" "}
            <Link href="/vagas/nova" className="link-externo">
              Publicar nova vaga
            </Link>
          </>
        ) : (
          <>
            Você está aqui como <strong>candidata</strong>.{" "}
            <Link href="/vagas" className="link-externo">
              Ver vagas abertas
            </Link>
          </>
        )}
      </p>

      <form action={sair}>
        <BotaoDeEnviar enviando="Saindo…">Sair</BotaoDeEnviar>
      </form>
    </section>
  );
}
