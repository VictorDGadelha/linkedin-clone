import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import {
  buscarEmpresa,
  listarArquivadasDoAutor,
  listarCandidaturasDe,
  listarVagasDoAutor,
} from "@/lib/api";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { apagar } from "@/app/vagas/[id]/editar/acoes";
import { apagarConta, desistir, sair } from "./acoes";

export const metadata: Metadata = {
  title: "Minha área · Leque de Vagas",
};

const CARTAO =
  "rounded-xl border border-borda transition-colors hover:border-borda-campo";

export default async function Painel() {
  const quem = await usuarioAtual();

  /* O proxy já barrou quem não tem crachá. Isto cobre o outro caso:
     crachá válido de alguém que não existe mais no banco/API. */
  if (!quem) redirect("/entrar");

  return (
    <section>
      <h1>Olá, {quem.nome}</h1>

      {quem.papel === "empresa" ? (
        <PainelDaEmpresa quem={quem} />
      ) : (
        <PainelDaCandidata quem={quem} />
      )}

      {/* Frente 3 · aula 10 */}
      <h2>Apagar a conta</h2>
      <p>A conta some, e as suas candidaturas vão junto. Não tem volta.</p>
      <BotaoDeApagar
        acao={apagarConta}
        pergunta="Apagar a sua conta? As suas candidaturas vão junto."
        enviando="Apagando…"
      >
        Apagar a minha conta
      </BotaoDeApagar>

      <form action={sair} className="mt-8">
        <BotaoDeEnviar variante="secundario" enviando="Saindo…">
          Sair
        </BotaoDeEnviar>
      </form>
    </section>
  );
}

async function PainelDaEmpresa({ quem }: { quem: Quem }) {
  const [empresa, vagas, arquivadas] = await Promise.all([
    quem.empresaSlug ? buscarEmpresa(quem.empresaSlug) : undefined,
    listarVagasDoAutor(quem.id),
    listarArquivadasDoAutor(quem.id), // frente 1 · aula 10
  ]);

  return (
    <>
      <p className="text-sm text-suave">
        Você publica pela{" "}
        <strong className="text-principal">
          {empresa?.nome ?? quem.empresaSlug}
        </strong>{" "}
        ·{" "}
        <Link href="/vagas/nova" className="text-principal">
          publicar vaga
        </Link>
        {quem.empresaSlug && (
          <>
            {" · "}
            <Link
              href={`/empresas/${quem.empresaSlug}/editar`}
              className="text-principal"
            >
              editar o perfil
            </Link>
          </>
        )}
      </p>

      <h2>Suas vagas</h2>
      {vagas.length === 0 ? (
        <p className="text-suave">
          Nenhuma vaga publicada por você.{" "}
          <Link href="/vagas/nova">Publicar a primeira</Link>
        </p>
      ) : (
        <ul className="grid gap-3">
          {vagas.map((vaga) => (
            <li
              key={vaga.id}
              className={`${CARTAO} flex flex-wrap items-center justify-between gap-3 px-4 py-3.5`}
            >
              <Link href={`/vagas/${vaga.id}`} className="no-underline">
                <span className="font-semibold text-principal">
                  {vaga.titulo}
                </span>
                <span className="block text-sm text-suave">
                  {vaga.area} · {vaga.senioridade} · {vaga.local}
                </span>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                {/* Aula 10 · o editar mora no painel, como o arquivar: a página
                    da vaga é igual para todo mundo (●). */}
                <Link
                  href={`/vagas/${vaga.id}/editar`}
                  className="inline-flex items-center rounded-lg border border-borda-campo px-3 py-2 text-sm font-medium text-principal no-underline hover:bg-superficie"
                >
                  Editar
                </Link>

                <form action={arquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar variante="secundario" enviando="Arquivando…">
                    Arquivar
                  </BotaoDeEnviar>
                </form>

                <BotaoDeApagar
                  acao={apagar.bind(null, vaga.id)}
                  pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
                  enviando="Apagando…"
                >
                  Apagar
                </BotaoDeApagar>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Frente 1 · aula 10: o caminho de volta do arquivar. */}
      {arquivadas.length > 0 && (
        <>
          <h2>Arquivadas</h2>
          <ul className="grid gap-3">
            {arquivadas.map((vaga) => (
              <li
                key={vaga.id}
                className={`${CARTAO} flex flex-wrap items-center justify-between gap-3 px-4 py-3.5`}
              >
                <span className="text-suave">{vaga.titulo}</span>
                <form action={desarquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar variante="secundario" enviando="Desarquivando…">
                    Desarquivar
                  </BotaoDeEnviar>
                </form>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

/* Frente 3 e Frente 4 · painel da candidata com botão Desistir (aula 10) */
async function PainelDaCandidata({ quem }: { quem: Quem }) {
  const candidaturas = await listarCandidaturasDe(quem.id);

  return (
    <>
      <h2>Suas candidaturas</h2>
      {candidaturas.length === 0 ? (
        <p className="text-suave">
          Nenhuma ainda. <Link href="/vagas">Ver as vagas</Link>
        </p>
      ) : (
        <ul className="grid gap-3">
          {candidaturas.map((c) => (
            <li
              key={c.id}
              className={`${CARTAO} flex flex-wrap items-center justify-between gap-3 px-4 py-3.5`}
            >
              {c.vaga ? (
                <Link href={`/vagas/${c.vaga.id}`} className="no-underline">
                  <span className="font-semibold text-principal">
                    {c.vaga.titulo}
                  </span>
                  <span className="block text-sm text-suave">
                    {c.vaga.empresa} · enviada em{" "}
                    {new Date(c.enviadaEm).toLocaleDateString("pt-BR")}
                  </span>
                </Link>
              ) : (
                <div>
                  <span className="font-semibold text-suave">
                    Vaga encerrada
                  </span>
                  <span className="block text-sm text-suave">
                    enviada em{" "}
                    {new Date(c.enviadaEm).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              )}

              {/* Frente 4 · aula 10 */}
              <BotaoDeApagar
                acao={desistir.bind(null, c.id)}
                pergunta={`Desistir da candidatura${c.vaga ? ` a "${c.vaga.titulo}"` : ""}?`}
                enviando="Desistindo…"
              >
                Desistir
              </BotaoDeApagar>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}