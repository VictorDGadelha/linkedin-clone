# Leque de Vagas · equipe `linkedin-clone`

Um mural de vagas de entrada em tecnologia. Empresas publicam, editam, arquivam, desarquivam e apagam suas vagas; pessoas em início ou transição de carreira exploram oportunidades que aceitam iniciante e se candidatam diretamente na plataforma.  
Projeto do curso **Introdução ao Next.js** (NickDev, 2026.2).

- **No ar (Vercel):** *(adicione o link publicado da equipe após o deploy na `main`)*
- **Os dados:** API do Leque de Vagas na gaveta da equipe `linkedin-clone` —  
  `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/linkedin-clone`
- **Documentação interativa (Swagger):**  
  https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs

---

## A equipe

| Pessoa | Frente | O que carrega |
| --- | --- | --- |
| **Marcelo Gomes** | 1 · Vaga | listagem, detalhe, publicar, editar, apagar, arquivar/desarquivar, camada `lib/api.ts` e design system base |
| **Victor Gadelha** | 2 · Empresa | listagem, detalhe com abas e edição do perfil da empresa, painel da empresa |
| **Bruno de Araújo** | 3 · Pessoa e candidatura | autenticação, cadastro, formulário de candidatura |
| **João Victor Camargo** | 4 · Busca e números | mural de vagas, filtros, números do catálogo e arquivar |

---

## Rodar na sua máquina

Precisa do **Node 20.9+**.

```bash
npm ci
cp .env.example .env.local   # preencha o AUTH_SECRET
npm run dev
```

Gere o `AUTH_SECRET` com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

O `.env.local` nunca vai para o Git (ignorado no `.gitignore`). Na Vercel, configure `AUTH_SECRET` em **Settings → Environment Variables**.

Para testar o login, use as contas de exemplo da API (senha `leque1234`):
- `ana@exemplo.com` — empresa (`aurora-tech`)
- `bruno@exemplo.com` — empresa (`nuvem-rosa`)
- `carla@exemplo.com` — candidata

---

## As regras de negócio

As regras de quem pode fazer o quê ficam centralizadas em [`lib/permissoes.ts`](./lib/permissoes.ts) e documentadas em [`PERMISSOES.md`](./PERMISSOES.md). A tela usa a regra por conveniência; a **Server Action** usa a **mesma função** como tranca real antes de chamar a API (que não tem login próprio):

- Só conta com papel `empresa` publica vaga, e sempre pela empresa vinculada à sessão (`quem.empresaSlug`) — nunca por um campo enviado no formulário.
- Só quem publicou a vaga (`vaga.autorId === quem.id`) pode editar, arquivar, desarquivar ou apagar a vaga.
- Vagas sem dono (`autorId === null`) não podem ser alteradas nem arquivadas.
- O `proxy.ts` protege `/vagas/nova`, `/vagas/:id/editar` e `/painel`, redirecionando quem não tem sessão válida para `/entrar`.

---

## O design do projeto

As cores moram em [`app/globals.css`](./app/globals.css), no `@theme` do **Tailwind CSS 4** (sem `tailwind.config.js`), com nomes semânticos de função e suporte automático a tema claro e escuro via `prefers-color-scheme` (sem JavaScript e sem cookie, preservando rotas estáticas). Nenhum componente da frente de Vagas usa cor hexadecimal solta.

| token | para que serve | claro | escuro |
| --- | --- | --- | --- |
| `fundo` | o fundo da página | `#ffffff` | `#09090b` |
| `superficie` | cartão, campo, esqueleto | `#f4f4f5` | `#18181b` |
| `borda` | a borda que só separa | `#e4e4e7` | `#27272a` |
| `borda-campo` | a borda que precisa ser vista (3 : 1) | `#71717a` | `#71717a` |
| `principal` | o texto | `#18181b` | `#fafafa` |
| `suave` | o texto secundário | `#52525b` | `#a1a1aa` |
| `sucesso` | o "aceita iniciante", o "salvo" | `#166534` | `#bbf7d0` |
| `sucesso-fundo` | o fundo do selo de sucesso | `#dcfce7` | `#14532d` |
| `erro` | erro de campo, botão de perigo | `#be123c` | `#fda4af` |
| `foco` | o anel de foco | `#6d28d9` | `#a78bfa` |

---

## Decisões

1. **Um único `FormularioDeVaga` para publicar e editar (Frente 1 — Aula 10).** Optamos por mover o formulário para `components/FormularioDeVaga.tsx` recebendo `acao`, `vaga?`, `botao` e `enviando`, descartando manter dois formulários duplicados. Assim, validação, acessibilidade (`Campo` + `AreaDeTexto` com `aria-invalid`/`aria-describedby`) e preservação de dados após recusa ficam num único lugar.
2. **`PUT` no editar e `PATCH` no arquivar/desarquivar (Frente 1 — Aulas 09 e 10).** Descartamos usar `PATCH` para tudo ou `PUT` para arquivar: a edição envia a vaga completa que estava na tela (`PUT /vagas/{id}`), enquanto arquivar e desarquivar alteram apenas o booleano `arquivada` (`PATCH /vagas/{id}`), preservando a vaga e suas candidaturas.
3. **ID preso por `.bind` na edição/exclusão + checagem de dono na Server Action (Frente 1 — Aula 10).** Descartamos confiar em campo `<input type="hidden">` ou esconder botões apenas na interface: o `.bind` evita troca trivial no DOM e a Server Action busca a vaga na API e valida `podeEditarVaga(quem, vaga)` antes de qualquer escrita.
4. **Detalhe da vaga em SSG (`●`) com `generateStaticParams` + `updateTag("vagas")` (Frente 1 — Aulas 04 a 10).** Descartamos tornar `/vagas/[id]` dinâmica (`ƒ`) para exibir botões de edição na página pública: os controles de dono moram no `/painel` (que já é `ƒ`), mantendo `/vagas` (`○`) e `/vagas/[id]` (`●`) rápidos e atualizados imediatamente após criar, editar, arquivar ou apagar via `updateTag("vagas")`.
5. **Números agregados via `GET /numeros` com etiqueta `"vagas"` (Frente 4 — Aula 09).** Escolhemos consumir o endpoint `/numeros` da API em `buscarNumeros()` (descartando trazer todas as vagas via `listarVagas()` para somar com `.length` no Next.js) e vinculamos o cache à etiqueta `"vagas"`. Assim, nenhum registro de vaga trafega pela rede apenas para exibir os totais do catálogo, e qualquer publicação ou arquivamento atualiza os números automaticamente via `updateTag("vagas")`.
6. **Botão de arquivar no `/painel` e validação de posse ao arquivar e desistir (Frente 4 — Aulas 07 e 10).** Descartamos exibir o botão de arquivar no mural público (`/vagas`) para manter a rota estática (`○`) sem ler sessão. Tanto no `arquivar` quanto no `desistir` (preso por `.bind(null, c.id)`), a Server Action consulta o recurso na API e valida `podeArquivar` / `podeDesistir` antes de gravar, impedindo alteração de registros de terceiros via DevTools.

---

## O que quebrou no caminho

- **Checkbox desmarcava após recusa de validação no React 19.** Ao enviar `/vagas/nova` ou `/vagas/[id]/editar` com algum campo inválido, o React 19 restaurava os campos não controlados ao estado inicial e desmarcava "Aceita quem está começando". Resolvemos aplicando `key={JSON.stringify(valores)}` no `<form>` e `defaultChecked={valores.aceitaIniciante === "on"}` para remontar os campos com os valores devolvidos pela Server Action.
- **Migration bloqueada ao adicionar `autorId` obrigatório na Aula 07.** O SQLite recusou criar uma coluna `NOT NULL` sem valor padrão em uma tabela que já continha vagas publicadas na Aula 06. Tornamos `autorId` opcional (`String?`) e documentamos a regra explícita de que vagas sem dono não podem ser arquivadas.
- **Contraste reprovado no tema claro antes da Aula 08.** Cores fixas pensadas para fundo escuro (`#a1a1aa` / `#fafafa`) ficavam ilegíveis ao alternar `prefers-color-scheme: light`. A migração para tokens semânticos no `@theme` resolveu o contraste nos dois temas sem multiplicar classes `dark:`.
- **Dependência residual do Prisma na contagem e busca de dono na transição para a API (Frente 4 — Aula 09).** Durante a migração da camada de dados, `NumerosDoCatalogo` e `arquivar` ainda dependiam de consultas Prisma locais (`prisma.vaga.count` e `buscarDonoDaVaga`), o que impediria o build na Vercel sem banco SQLite. Centralizamos `buscarNumeros()` e `buscarVaga()` em `lib/api.ts` usando `fetch` e invalidação por tags.

---

## O que ficou de fora

- A migração completa de componentes das outras frentes para o Tailwind 4 (classes legadas ainda mantidas em `@layer components` no `app/globals.css` para não quebrar as telas das demais frentes).
- O fluxo de cadastro (`/cadastro`), desistência de candidatura e exclusão de conta no painel (escopo das Frentes 3 e 4).
