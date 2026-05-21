# ConnectStock

Sistema de Controle de Almoxarifado para a Connect Provedor de Internet.

## Stack

- **Frontend:** React 18 + TypeScript + Vite
- **UI:** Tailwind CSS + shadcn/ui
- **Estado servidor:** TanStack Query v5
- **Backend / Auth / DB:** Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Deploy:** Vercel (CI/CD via GitHub)

---

## Pré-requisitos

- Node.js >= 20.x
- npm >= 10.x (ou pnpm >= 9.x)
- Conta no [Supabase](https://supabase.com) com um projeto criado

---

## Setup local

### 1. Clone o repositório

```bash
git clone https://github.com/connect-isp/connectstock.git
cd connectstock
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.local.example .env.local
```

Abra `.env.local` e preencha:

| Variável | Onde encontrar |
|---|---|
| `VITE_SUPABASE_URL` | Supabase Dashboard → Project Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API → anon / public key |

> **Atenção:** Nunca use a `service_role` key no frontend. Apenas a `anon` key.

### 4. Execute as migrations no Supabase

No painel do Supabase, acesse **SQL Editor** e execute os arquivos em ordem:

```
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_rls_policies.sql
supabase/migrations/003_seed_categories.sql
```

### 5. Rode o projeto em desenvolvimento

```bash
npm run dev
```

O app estará disponível em `http://localhost:5173`.

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção (typecheck + bundling) |
| `npm run preview` | Preview do build de produção localmente |
| `npm run lint` | ESLint em todos os arquivos `.ts` e `.tsx` |
| `npm run format` | Prettier em `src/` |

---

## Estrutura de branches

| Branch | Propósito |
|---|---|
| `main` | Produção — deploy automático via Vercel |
| `develop` | Staging — integração contínua |
| `feature/*` | Features individuais (ex: `feature/employees`) |

---

## Convenções de commit

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(employees): add CPF validation with digit check
fix(movements): prevent withdrawal when stock is zero
chore(deps): bump supabase-js to 2.45.4
```

---

## Deploy (Vercel)

1. Conecte o repositório GitHub no painel da Vercel
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. Adicione as variáveis de ambiente (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`) nas configurações do projeto na Vercel
6. Deploys automáticos acontecem a cada push na branch `main`
