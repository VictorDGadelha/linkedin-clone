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
    <section>
      <h1>Olá, {quem.nome}</h1>

      <p className="text-sm text-suave">
        {quem.papel === "empresa" ? (
          <>
            Você publica pela{" "}
            <strong className="text-principal">
              {empresa?.nome ?? quem.empresaSlug}
            </strong>{" "}
            ·{" "}
            <Link href="/vagas/nova" className="text-principal">
              publicar vaga
            </Link>
          </>
        ) : (
          <>
            Você está aqui como{" "}
            <strong className="text-principal">candidata</strong> ·{" "}
            <Link href="/vagas" className="text-principal">
              ver vagas abertas
            </Link>
          </>
        )}
      </p>

      <form action={sair} className="mt-8">
        <BotaoDeEnviar variante="secundario" enviando="Saindo…">
          Sair
        </BotaoDeEnviar>
      </form>
    </section>
  );
}
