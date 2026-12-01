# Tabela de Permissões · Aula 07

Este documento registra as regras combinadas pela equipe sobre **quem pode fazer o quê** no **Leque de Vagas**. Cada linha abaixo corresponde a uma função pura em [`lib/permissoes.ts`](./lib/permissoes.ts), chamada tanto pela tela (conveniência) quanto pela Server Action (tranca real).

---

## 1. Regras por verbo

| Verbo | Quem pode | Depende de | Frente |
|---|---|---|---|
| **Publicar vaga** | Quem fala por uma empresa (`papel === "empresa"` e `empresaSlug` definido) | Papel | Frente 1 (Vaga) |
| **Editar o perfil da empresa** | Quem fala por **aquela** empresa (`papel === "empresa"` e `empresaSlug === slug`) | Papel + qual empresa | Frente 2 (Empresa) |
| **Candidatar-se** | Quem entrou como candidata (`papel === "candidata"`) | Papel | Frente 3 (Pessoa e candidatura) |
| **Arquivar vaga** | Quem publicou **aquela** vaga (`vaga.autorId === quem.id`) | Dono | Frente 4 (Busca e números) |
| **Criar conta** | Qualquer pessoa — sempre criada com papel `candidata` (definido no servidor) | — | Frente 3 (Pessoa e candidatura) |

---

## 2. Regras para vagas sem dono

- **Vagas criadas antes da Aula 07** (`autorId = null` no banco): **ninguém pode arquivá-las**, pois não possuem autor registrado. O campo `autorId` no `model Vaga` é opcional (`String?`) justamente para manter compatibilidade com as vagas já existentes na tabela sem exigir um valor inventado na migration.
- **Vagas do `dados/vagas.json`** (publicadas pelo time): não estão na tabela `Vaga` do banco (não têm `autorId`), portanto também **ninguém pode arquivá-las** pela aplicação.

---

## 3. Regra de ouro de segurança

- **Quem é vem sempre da sessão** (`usuarioAtual()`), nunca de campos do formulário (`empresaSlug`, `autorId`, `pessoaId`, `papel`, `nome` ou `email`).
- **`proxy.ts`** redireciona usuários sem sessão nas rotas protegidas (`/vagas/nova`, `/painel`, etc.), mas a **autorização definitiva** acontece dentro de cada Server Action antes de validar ou gravar qualquer dado.
