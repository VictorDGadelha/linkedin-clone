"use client";

import { useEffect } from "react";
import Botao from "@/components/ui/Botao";

export default function VagasError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section
      role="alert"
      className="rounded-xl border border-borda bg-superficie p-8 text-center"
    >
      <p className="mx-auto w-fit rounded-full border border-erro px-3 py-1 text-xs font-semibold text-erro">
        Serviço indisponível
      </p>
      <h2>Não foi possível carregar as vagas</h2>
      <p className="text-suave">
        Houve um problema ao buscar as oportunidades. Tente novamente em instantes.
      </p>
      {error.digest && (
        <p className="font-mono text-xs text-suave">ID do erro: {error.digest}</p>
      )}
      <div className="mt-6">
        <Botao onClick={() => reset()}>Tentar novamente</Botao>
      </div>
    </section>
  );
}
