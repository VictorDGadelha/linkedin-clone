import { z } from "zod";

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
export const EsquemaDaVaga = z.object({
  titulo:      z.string().min(5, "O título precisa de pelo menos 5 letras."),
  // (aula 07) O empresaSlug saiu daqui: por qual empresa se publica vem da
  // SESSÃO. Campo fora do esquema é ignorado — mandar um no POST não adianta.
  area:        z.string().min(1, "Escolha a área."),
  senioridade: z.string().min(1, "Escolha a senioridade."),
  local:       z.string().min(1, "Diga onde é: remoto, híbrido ou a cidade."),
  descricao:   z.string()
                .min(80, "Descreva a vaga em pelo menos 80 caracteres.")
                .max(2000, "Passou de 2000 caracteres."),

  // O CHECKBOX. Desmarcado, a chave NÃO CHEGA — não vem `false`, não vem
  // string vazia: não vem nada. Marcado, vale o texto "on". Por isso o
  // par .optional() + .transform(), e não z.boolean().
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

// ─── AULA 07 · LOGIN ───────────────────────────────────────────────────
export const EsquemaDoLogin = z.object({
  email: z.email("Esse e-mail não parece válido."),
  senha: z.string("Digite a senha.").min(1, "Digite a senha."),
});

// ─── FRENTE 2 ──────────────────────────────────────────────────────────
// Repare no que NÃO está aqui: o slug. Ele é a chave que liga vaga e
// empresa; deixá-lo editável quebra a listagem da empresa em silêncio.
// Campo que não pode mudar não entra no esquema — assim, se alguém mandar
// um slug no POST, ele é simplesmente ignorado.
export const EsquemaDaEmpresa = z.object({
  nome:  z.string().min(1, "O nome da empresa é obrigatório."),
  sobre: z.string()
          .min(20, "Conte um pouco mais: pelo menos 20 caracteres.")
          .max(500, "O campo 'sobre' não pode exceder 500 caracteres."),
  site:  z.string().url("Precisa ser um endereço completo, com https://."),
});

// ─── FRENTE 3 ──────────────────────────────────────────────────────────
export const EsquemaDaCandidatura = z.object({
  vagaId: z.string("Vaga não informada.").min(1, "Vaga não informada."),
  // (aula 07) nome e e-mail saíram: quem se candidata é quem está na sessão.
  habilidades: z.array(z.string()).min(1, "Escolha ao menos uma habilidade."),
});

// Repare no que NÃO está aqui: o papel. Quem se cadastra pelo site é
// candidata, e quem decide isso é a ação.
export const EsquemaDoCadastro = z.object({
  nome: z.string("Diga o seu nome completo.").trim().min(3, "Diga o seu nome completo."),
  email: z.email("Esse e-mail não parece válido."),
  senha: z.string("A senha precisa de pelo menos 8 caracteres.").min(8, "A senha precisa de pelo menos 8 caracteres."),
});

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
// Uma ação que recebe UM campo também valida. Um id vazio ou inventado
// chega igual pelo POST, e é o mesmo caminho de qualquer outro dado.
export const EsquemaDeArquivar = z.object({
  id: z.string().min(1, "Vaga não informada."),
});