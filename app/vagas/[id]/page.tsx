// app/vagas/[id]/page.tsx
// FRENTE 1 · Página de Detalhe da Vaga
// Mantida como Server Component ("marque a folha, não a raiz").

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { buscarVaga, listarVagas } from "@/lib/api";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const vagas = await listarVagas();
  return vagas.map((vaga) => ({ id: String(vaga.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    return { title: "Vaga não encontrada · Leque de Vagas" };
  }

  return {
    title: `${vaga.titulo} · ${vaga.empresa} | Leque de Vagas`,
    description: vaga.descricao.slice(0, 150),
  };
}

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <div>
        <Link href="/vagas" className="text-sm text-suave hover:text-principal">
          ← Voltar para listagem de vagas
        </Link>
      </div>

      {/* Título e ficha vêm prontos do servidor. Não mudam depois. */}
      <header className="space-y-2">
        <h1>{vaga.titulo}</h1>
        <p className="text-suave">
          <Link
            href={`/empresas/${vaga.empresaSlug}`}
            className="font-medium text-principal"
          >
            {vaga.empresa}
          </Link>
          {" · "}
          {vaga.area} · {vaga.senioridade} · {vaga.local}
        </p>

        {/* Os mesmos tokens do selo do CardDeVaga: verde é "sucesso", e
            "sucesso" já tem os dois valores conferidos. */}
        {vaga.aceitaIniciante && (
          <p className="w-fit rounded-full bg-sucesso-fundo px-3 py-1 text-sm font-medium text-sucesso">
            Aceita quem está começando
          </p>
        )}
      </header>

      <div>
        <BotaoCopiarLink titulo={vaga.titulo} />
      </div>

      <section className="border-t border-borda pt-6">
        <h2>Sobre a vaga</h2>
        <DescricaoDaVaga texto={vaga.descricao} />
      </section>

      <div>
        <Link href={`/empresas/${vaga.empresaSlug}`} className="text-sm font-medium text-principal">
          Conheça mais sobre a {vaga.empresa} →
        </Link>
      </div>

      {/* Componente de cliente da Frente 3: Formulário de candidatura */}
      <section className="border-t border-borda pt-6">
        <h2>Candidatar-se a esta oportunidade</h2>
        <FormularioDeCandidatura tituloDaVaga={vaga.titulo} />
      </section>
    </article>
  );
}
