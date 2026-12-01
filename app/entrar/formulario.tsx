"use client";

import { useActionState } from "react";
import { entrar } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeEntrada() {
  const [estado, acaoDoForm] = useActionState(entrar, ESTADO_INICIAL);
  const { valores, erros } = estado;

  return (
    <form action={acaoDoForm} className="form-vaga">
      <label className="campo">
        <span className="campo-label">E-mail</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          placeholder="ex: ana@exemplo.com"
          defaultValue={valores.email}
          className={erros.email ? "input-erro" : ""}
        />
        {erros.email && <p className="msg-erro">{erros.email}</p>}
      </label>

      <label className="campo">
        <span className="campo-label">Senha</span>
        <input
          name="senha"
          type="password"
          autoComplete="current-password"
          className={erros.senha ? "input-erro" : ""}
        />
        {erros.senha && <p className="msg-erro">{erros.senha}</p>}
      </label>

      {estado.mensagem && (
        <p className="msg-erro" role="alert">
          {estado.mensagem}
        </p>
      )}

      <BotaoDeEnviar enviando="Entrando…">Entrar</BotaoDeEnviar>
    </form>
  );
}
