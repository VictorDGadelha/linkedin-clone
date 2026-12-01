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

// ─── FRENTE 2 · Empresa ─────────────────────────────────────────────────
// (Frente 2 acrescenta podeEditarEmpresa aqui)

// ─── FRENTE 3 · Pessoa e candidatura ────────────────────────────────────
// (Frente 3 acrescenta podeCandidatar aqui)

// ─── FRENTE 4 · Busca e números ─────────────────────────────────────────
// (Frente 4 acrescenta podeArquivar aqui)
