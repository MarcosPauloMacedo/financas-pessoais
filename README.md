# Finanças Pessoais

Monorepo para uma aplicação de controle financeiro pessoal.

O repositório contém um backend em NestJS com Prisma e um frontend em Next.js. Todos os comandos principais podem ser rodados a partir da raiz do projeto, usando os scripts definidos no `package.json` principal.

## Estrutura do monorepo

- `backend/` — API NestJS, Prisma e lógica de negócio
- `frontend/` — aplicação Next.js
- `package.json` raiz — scripts que orquestram as duas aplicações via PNPM filters
- `pnpm-workspace.yaml` — define os pacotes `backend` e `frontend`

## Tecnologias principais

- `NestJS` para backend
- `Prisma` para ORM e acesso ao banco de dados
- `Next.js` para frontend
- `shadcn` para componentes reutilizáveis
- `Tailwind CSS` para estilização
- `pnpm` para gerenciamento de monorepo e dependências

## Comandos importantes

### Instalação

```bash
pnpm install
```

### Gerar cliente Prisma

```bash
pnpm run prisma
```

Esse comando executa:

- `pnpm --filter financas-backend exec prisma generate`

Use sempre após alterar o `backend/prisma/schema.prisma`.

### Desenvolvimento

```bash
pnpm run dev-backend
pnpm run dev-frontend
```

- `pnpm run dev-backend` — inicia o backend NestJS em modo watch
- `pnpm run dev-frontend` — inicia o frontend Next.js em modo desenvolvimento

### Build e execução

```bash
pnpm run build
pnpm run start-backend
pnpm run start-frontend
```

- `pnpm run build` — compila o frontend e o backend
- `pnpm run start-backend` — inicia o backend em modo de produção
- `pnpm run start-frontend` — inicia o frontend em modo de produção

### Outros scripts

```bash
pnpm run lint
pnpm run test
```

- `pnpm run lint` — executa ESLint nos pacotes `financas-backend` e `financas-frontend`
- `pnpm run test` — executa testes no backend e no frontend

## Scripts do `package.json` raiz

| Script | O que faz |
| --- | --- |
| `prisma` | Gera o cliente Prisma para o backend |
| `dev-backend` | Inicia o backend NestJS em modo desenvolvimento |
| `dev-frontend` | Inicia o frontend Next.js em modo desenvolvimento |
| `build` | Gera o build do frontend e do backend |
| `start-backend` | Inicia o backend em produção |
| `start-frontend` | Inicia o frontend em produção |
| `lint` | Roda ESLint em backend e frontend |
| `test` | Roda testes em backend e frontend |

## Backend

O backend é responsável por:

- autenticação e autorização
- gerenciamento de usuários
- registro e consulta de transações
- categorização de receitas e despesas
- integração com o Prisma para o banco de dados

### Módulos principais

- `AuthModule` — login, refresh token e proteção de rotas
- `UserModule` — usuários e perfil
- `CategoryModule` — categorias de transação
- `TransactionModule` — CRUD de transações e relatórios
- `AssistantModule` — assistente com OpenAI
- `PrismaModule` — acesso ao banco e cliente Prisma gerado

### Por que NestJS + Prisma?

- arquitetura modular clara e fácil de manter
- injeção de dependência nativa para serviços e repositórios
- validação e pipes prontos para uso
- tipagem forte em TypeScript em todo o stack
- Prisma oferece modelagem de dados declarativa e cliente gerado automático

### Arquivos relevantes

- `backend/src/` — código fonte do backend
- `backend/prisma/schema.prisma` — definição do modelo de dados e enums

## Frontend

O frontend é responsável por:

- interface de usuário para cadastro de transações
- exibição de saldos e relatórios
- filtros por data e categoria
- autenticação de usuário

### Por que Next.js?

- renderização server-side e rotas automáticas
- build e performance otimizados
- integração simples com API externa
- experiência de desenvolvimento rápida com hot reload

### Arquivos relevantes

- `frontend/src/` — código fonte do frontend

## Dicas de uso

- Sempre rode `pnpm run prisma` depois de alterar o schema do Prisma.
- Use `pnpm run dev-backend` e `pnpm run dev-frontend` em terminais separados durante o desenvolvimento.
- Se algum pacote não for encontrado, verifique se `pnpm install` foi executado na raiz.

## Variáveis de ambiente

### Backend

O backend usa as seguintes variáveis de ambiente:

- `DATABASE_URL` — URL de conexão com o banco MySQL.
- `FRONTEND_URL` — URL permitida no CORS para o frontend (default `http://localhost:3000`).
- `PORT` — porta em que o servidor NestJS escuta (default `8080`).
- `OPENAI_API_KEY` — chave de API do OpenAI para o serviço de assistente.
- `OPENAI_API_URL` — URL base da API OpenAI (por exemplo, `https://api.openai.com/v1`).
- `JWT_SECRET` — segredo usado para assinar tokens JWT.
- `JWT_REFRESH_SECRET` — segredo usado para assinar refresh tokens.

### Frontend

O frontend usa esta variável de ambiente:

- `NEXT_PUBLIC_BACKEND_URL` — URL base da API backend que o frontend consome, por exemplo `http://localhost:8080/api`.

> O frontend só precisa da variável pública `NEXT_PUBLIC_BACKEND_URL`, enquanto o backend precisa das chaves e segredos sensíveis.

## Observações

- Não é necessário entrar nos subdiretórios para rodar os scripts principais.
- O monorepo usa `pnpm --filter` para direcionar comandos ao pacote correto.
- O `frontend` e o `backend` são executáveis separados, mas orquestrados pelo `package.json` raiz.

## `.github` e prompt/agent toolchain

O repositório inclui uma pasta `.github` que documenta as instruções e os agentes utilizados para desenvolver e revisar o projeto.

- `.github/copilot-instructions.md` define o contexto geral do projeto, guias de backend e frontend, padrões de arquitetura e regras de negócio.
- `.github/agents/` contém perfis de agentes especializados:
  - `backend.md` para tarefas de backend e API
  - `frontend.md` para tarefas de UI/Next.js e consumo de API
  - `reviewer.md` para revisar integração, consistência e arquitetura
  - `designer.md` para análise de interface e UX/UI
- `.github/prompts/` contém modelos de prompt para tarefas comuns como criar entidades, gerar funcionalidades completas, consumir APIs e revisar código.

Esses arquivos não são executados como código no aplicativo, mas ajudam a padronizar como o projeto é criado e revisado quando se usa assistentes baseados em prompts e workflows de desenvolvimento guiados.
