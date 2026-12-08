import Link from "next/link";

export default function VagaNotFound() {
  return (
    <section className="rounded-xl border border-borda bg-superficie p-8 text-center">
      <h1>404 · Vaga não encontrada</h1>
      <p className="text-suave">
        Desculpe, a vaga que você tentou acessar não existe ou já foi preenchida.
      </p>
      <p className="mt-6">
        <Link
          href="/vagas"
          className="inline-flex rounded-lg bg-principal px-4 py-2 font-medium text-fundo no-underline hover:opacity-90"
        >
          Ver todas as vagas
        </Link>
      </p>
    </section>
  );
}
