// lib/api.ts
// FRENTE 1 · Camada centralizada de acesso a dados da aplicação.
// Este é o ÚNICO arquivo do projeto que conhece o endereço da API do Leque de Vagas.
// As outras três frentes apenas importam e chamam estas funções.

import type {
  Candidatura,
  Empresa,
  Pessoa,
  Vaga,
  VagaNova,
} from "@/lib/tipos";
import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";

/* ─── O ENDEREÇO ──────────────────────────────────────────────────────────
   A aula 04 avisou: "a URL mora aqui, e só aqui. Quando a fonte trocar — a
   API do Spring Boot, um banco, o que for — é ESTA linha que muda". Trocou.
   O backend agora é a API do Leque de Vagas, no endereço da equipe: o mesmo
   para o seu localhost, para o das outras três pessoas e para o site no ar. */
const API =
  "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/linkedin-clone";

// Mantida temporariamente apenas para listarEmpresas() (Frente 2 migra no desafio 09)
const FONTE =
  process.env.NEXT_PUBLIC_DADOS_URL ||
  "https://raw.githubusercontent.com/VictorDGadelha/linkedin-clone/main/dados";

// Depósito temporário para a Frente 3 (migra para a API no desafio 09)
const candidaturas: Candidatura[] = [];

/* ─── LER ─────────────────────────────────────────────────────────────────
   O GET de sempre, com a etiqueta da aula 04: depois de gravar, a ação avisa
   a etiqueta, e toda página que leu aquele dado fica sabendo. 404 não é
   falha: é "não existe", e quem decide o que fazer é a página. */
async function ler<T>(
  caminho: string,
  etiqueta: string
): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) {
    throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  }
  return resposta.json();
}

/* ─── GRAVAR ──────────────────────────────────────────────────────────────
   POST, PUT, PATCH e DELETE. Recusa da API (422, 409, 401) não é exceção: é
   conversa, e volta para o formulário — os campos vêm no mesmo formato do
   `erros` do Estado. Exceção é a API fora do ar (5xx): essa vai para o
   error.tsx. */
export type Gravou<T> =
  | { ok: true; dado: T }
  | {
      ok: false;
      status: number;
      erros: Record<string, string>;
      mensagem: string;
    };

async function gravar<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) {
    throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  }
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const lido = await resposta.json();
  if (resposta.ok) return { ok: true, dado: lido };
  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro,
  };
}

/* ─── FRENTE 1 · VAGAS (na API do Leque de Vagas) ───────────────────────── */

export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas", "vagas")) ?? [];
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

/** Quem dá o id, a data e o nome da empresa é a API: por isso ela devolve a vaga criada. */
export async function guardarVaga(vaga: VagaNova, autorId: string) {
  return gravar<Vaga>("POST", "/vagas", { ...vaga, autorId });
}

/** (aula 10) O PUT manda a vaga inteira: o que a API guarda é o que o formulário mostrou. */
export async function trocarVaga(id: string, vaga: VagaNova) {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

/** (aula 10) Responde 204, sem corpo. As candidaturas da vaga, quem apaga junto é a API. */
export async function apagarVaga(id: string) {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

/** As vagas abertas de UMA pessoa, para o painel. */
export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return (
    (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}`, "vagas")) ??
    []
  );
}

/** PATCH, e não PUT: só um campo muda, e a vaga continua inteira na API. */
export async function arquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, {
    arquivada: true,
  });
}

/** (aula 10 · frente 1) O caminho de volta: o mesmo PATCH, com false. */
export async function desarquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, {
    arquivada: false,
  });
}

/** (aula 10 · frente 1) As arquivadas de UMA pessoa. Sem o filtro, a API só manda as abertas. */
export async function listarArquivadasDoAutor(
  autorId: string
): Promise<Vaga[]> {
  return (
    (await ler<Vaga[]>(
      `/vagas?autor=${encodeURIComponent(autorId)}&arquivada=true`,
      "vagas"
    )) ?? []
  );
}

/* ─── O LOGIN (na API do Leque de Vagas) ──────────────────────────────────
   Quem confere a senha é a API: o site pergunta "confere?", e nunca vê o hash. */

export async function conferirLogin(
  email: string,
  senha: string
): Promise<Pessoa | null> {
  const gravou = await gravar<Pessoa>("POST", "/sessoes", { email, senha });
  return gravou.ok ? gravou.dado : null;
}

/** Sem cache: o papel de alguém pode mudar, e o painel precisa saber no próximo clique. */
export async function buscarPessoa(id: string): Promise<Pessoa | null> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (resposta.status === 404) return null;
  if (!resposta.ok) {
    throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  }
  return resposta.json();
}

/* ─── FRENTE 2 · EMPRESAS (aguardando migração da Frente 2 no desafio 09) ─ */

async function buscarEmpresasPublicadas(): Promise<Empresa[]> {
  try {
    const resposta = await fetch(`${FONTE}/empresas.json`, {
      next: { revalidate: 3600, tags: ["empresas"] },
    });
    if (resposta.ok) {
      return await resposta.json();
    }
  } catch {
    // Fallback local
  }

  const caminhoLocal = path.join(process.cwd(), "dados", "empresas.json");
  if (fs.existsSync(caminhoLocal)) {
    const conteudo = fs.readFileSync(caminhoLocal, "utf-8");
    return JSON.parse(conteudo);
  }

  throw new Error(
    "Não foi possível carregar as empresas nem pela URL externa nem pelo arquivo local."
  );
}

export async function listarEmpresas(): Promise<Empresa[]> {
  const publicadas = await buscarEmpresasPublicadas();
  const editadas = await prisma.empresa.findMany();
  const empresasDoBanco = new Map(
    editadas.map((empresa) => [empresa.slug, empresa])
  );
  return publicadas.map(
    (empresa) => empresasDoBanco.get(empresa.slug) ?? empresa
  );
}

export async function buscarEmpresa(
  slug: string
): Promise<Empresa | undefined> {
  const editada = await prisma.empresa.findUnique({ where: { slug } });
  if (editada) return editada;

  const publicadas = await listarEmpresas();
  return publicadas.find((empresa) => empresa.slug === slug);
}

export async function guardarEmpresa(empresa: Empresa): Promise<void> {
  await prisma.empresa.upsert({
    where: { slug: empresa.slug },
    update: {
      nome: empresa.nome,
      sobre: empresa.sobre,
      site: empresa.site,
    },
    create: {
      slug: empresa.slug,
      nome: empresa.nome,
      sobre: empresa.sobre,
      site: empresa.site,
    },
  });
}

/* ─── FRENTE 3 (aguardando migração no desafio) ──────────────────────────── */

export function guardarCandidatura(candidatura: Candidatura): void {
  candidaturas.push(candidatura);
}
