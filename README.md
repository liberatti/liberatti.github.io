# liberatti.github.io

Portfólio pessoal e hub de projetos open-source construído com **VitePress** e publicado no **GitHub Pages** via **GitHub Actions**.

## Pré-requisitos

- **Node.js** (recomendado v22+, compatível com o workflow em `.github/workflows/deploy.yml`)
- **npm**

## Como executar localmente

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento com recarregamento automático:

```bash
npm run docs:dev
```

3. Para gerar o build de produção e visualizar localmente:

```bash
npm run docs:build
npm run docs:preview
```

O build estático é gerado em `docs/.vitepress/dist`.

## Estrutura principal

- `docs/index.md` — Página inicial do portfólio
- `docs/about.md` — Perfil e links
- `docs/privacy.md` — Política de Privacidade genérica (`/privacy`)
- `docs/terms.md` — Termos de Uso genéricos (`/terms`)
- `docs/.vitepress/config.mts` — Navegação, barra lateral, busca local e sitemap
- `docs/public/robots.txt` — Arquivo `robots.txt` copiado para a raiz do build
- `.github/workflows/deploy.yml` — Pipeline de build e deploy automático para o GitHub Pages

## Deploy

O deploy é disparado automaticamente a cada push na branch `main` (ou manualmente via `workflow_dispatch`) pelo GitHub Actions.

No repositório do GitHub, certifique-se de que **Settings → Pages → Build and deployment → Source** esteja configurado como **GitHub Actions**.

Portfólio pessoal e hub de projetos open-source construído com **VitePress** e publicado no **GitHub Pages** via **GitHub Actions**.

## Pré-requisitos

- **Node.js** (recomendado v22+, compatível com o workflow em `.github/workflows/deploy.yml`)
- **npm**

## Como executar localmente

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento com recarregamento automático:

```bash
npm run docs:dev
```

3. Para gerar o build de produção e visualizar localmente:

```bash
npm run docs:build
npm run docs:preview
```

O build estático é gerado em `docs/.vitepress/dist`.

## Estrutura principal

- `docs/index.md` — Página inicial do portfólio
- `docs/about.md` — Perfil e links
- `docs/privacy.md` — Política de Privacidade genérica (`/privacy`)
- `docs/terms.md` — Termos de Uso genéricos (`/terms`)
- `docs/.vitepress/config.mts` — Navegação, barra lateral, busca local e sitemap
- `docs/public/robots.txt` — Arquivo `robots.txt` copiado para a raiz do build
- `.github/workflows/deploy.yml` — Pipeline de build e deploy automático para o GitHub Pages

## Deploy

O deploy é disparado automaticamente a cada push na branch `main` (ou manualmente via `workflow_dispatch`) pelo GitHub Actions.

No repositório do GitHub, certifique-se de que **Settings → Pages → Build and deployment → Source** esteja configurado como **GitHub Actions**.
