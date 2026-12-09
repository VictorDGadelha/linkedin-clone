import type { Quem } from "@/lib/sessao";

/**
 * AS REGRAS DE QUEM PODE O QUÊ, num arquivo só.
 *
 * - a TELA usa para decidir o que desenhar (conveniência);
 * - a AÇÃO usa para decidir se faz (a tranca).
 *
 * Regra escrita duas vezes diverge na primeira mudança. Escrita uma vez, a
 * tela e a ação nunca discordam.
 */

// ─── FRENTE 1 · Vaga ────────────────────────────────────────────────────
/** Publicar vaga: só quem fala por uma empresa.
 *  O retorno `quem is Quem & { empresaSlug: string }` informa ao TypeScript
 *  que, quando a função responde `true`, `quem` não é nulo e `quem.empresaSlug`
 *  é garantidamente uma string. */
export function podePublicar(
  quem: Quem | null
): quem is Quem & { empresaSlug: string } {
  return quem?.papel === "empresa" && typeof quem.empresaSlug === "string";
}

/** Editar e apagar uma vaga: a MESMA regra do arquivar — só quem publicou. (aula 10)
 *  Um nome novo para a mesma função, e não uma cópia dela: se a regra mudar,
 *  muda nos três botões de uma vez. */
export function podeEditarVaga(
  quem: Quem | null,
  vaga: { autorId: string | null }
): boolean {
  return podeArquivar(quem, vaga);
}

// ─── FRENTE 2 · Empresa ─────────────────────────────────────────────────
// (Frente 2 acrescenta podeEditarEmpresa aqui)

// ─── FRENTE 3 · Pessoa e candidatura ────────────────────────────────────
/** Candidatar-se: somente pessoas com papel de candidata. */
export function podeCandidatar(
  quem: Quem | null
): quem is Quem & { papel: "candidata" } {
  return quem?.papel === "candidata";
}

// ─── FRENTE 4 · Busca e números ─────────────────────────────────────────
/** Arquivar e desarquivar: só quem publicou. Vaga sem dono ninguém mexe. */

/** Desistir de uma candidatura: só a pessoa que se candidatou. (aula 10 · frente 4) */
export function podeDesistir(
  quem: Quem | null,
  candidatura: { pessoaId: string | null }
): boolean {
  return quem !== null && candidatura.pessoaId === quem.id;
}

export function podeArquivar(
  quem: Quem | null,
  vaga: { autorId: string | null }
): boolean {
  return quem !== null && vaga.autorId === quem.id;
}
