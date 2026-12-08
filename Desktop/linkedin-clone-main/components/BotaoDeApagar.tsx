"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado) => Promise<Estado>;
  pergunta: string;
  enviando: string;
  children: React.ReactNode;
};

/* (aula 10) Apagar não tem volta, então o navegador pergunta antes. O confirm
   é conveniência: a tranca continua na ação, no servidor. */
export default function BotaoDeApagar({
  acao,
  pergunta,
  enviando,
  children,
}: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);

  return (
    <form
      action={acaoDoForm}
      className="grid gap-2"
      onSubmit={(evento) => {
        if (!confirm(pergunta)) evento.preventDefault();
      }}
    >
      <div>
        <BotaoDeEnviar variante="perigo" enviando={enviando}>
          {children}
        </BotaoDeEnviar>
      </div>
      {estado.mensagem && (
        <p className="m-0 text-sm text-erro" role="alert">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
