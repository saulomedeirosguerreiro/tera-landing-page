# TERA — site institucional

> Tecnologia que transforma ideias em realidade.

Site One Page da TERA (PT/EN), construído conforme o **Documento Mestre do Projeto Institucional v1.0**: estética dark e cinematográfica, elementos 3D interativos, ecossistema com três unidades (LAB, KIDS, STUDIO), portfólio de conceitos, formulário de agendamento em etapas, SEO, analytics com consentimento e estrutura de privacidade (LGPD).

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Three.js (direto, sem wrappers) · GSAP + ScrollTrigger · Lenis · Zod · React Router · Vercel (hospedagem + função serverless).

## Como rodar

```bash
npm install
cp .env.example .env   # opcional: só é necessário para o envio do formulário e o GA4
npm run dev            # http://localhost:5173  (inclui /api/contact em modo dev)
npm run build          # typecheck + build + HTML por rota + sitemap
npm run preview        # serve a pasta dist
npm run lint
```

Requer Node 20+.

## Estrutura

```
api/contact.ts            Função serverless: valida (Zod), anti-spam e encaminha ao Google Forms
shared/contact-schema.ts  Schema único do formulário (frontend + backend)
scripts/                  prerender-meta.mjs (metadados por rota + sitemap) · make-og-image.mjs
src/
  app/         Rotas, providers e contextos (rota, abertura, unidade ativa)
  layout/      Header, MenuOverlay, Intro (abertura), Footer, CookieBanner, LangSwitch
  sections/    Hero, Manifesto, Ecosystem (unidades), Solutions, Projects, About, Contact
  three/       core.ts (renderer, luz, qualidade, ciclo de vida) · Scene3D.tsx · scenes/*
  animations/  motion.tsx (Lenis + ScrollTrigger, reveal, parallax, reduced-motion)
  forms/       ScheduleForm (4 etapas)
  content/     pt.ts · en.ts · legal.ts · types.ts   ← todo o texto do site
  i18n/        Provider de idioma e utilitários de texto
  seo/         routes.json (rotas, títulos, descrições) · useSeo.ts
  analytics/   ga.ts (GA4) · consent.tsx (preferências de cookies)
  brand/       Logo.tsx (logomarcas oficiais em SVG)
  config/      site.ts (e-mail, domínio, redes sociais)
```

### Onde alterar o quê

| Quero mudar…                         | Arquivo                                   |
| ------------------------------------ | ----------------------------------------- |
| Textos (PT / EN)                     | `src/content/pt.ts` · `src/content/en.ts` |
| Projetos do portfólio                | `projects.items` em `pt.ts` e `en.ts`     |
| E-mail de contato, redes sociais     | `src/config/site.ts`                      |
| Títulos/descrições de SEO e rotas    | `src/seo/routes.json`                     |
| Políticas de privacidade e cookies   | `src/content/legal.ts`                    |
| Cores e tipografia                   | `@theme` em `src/index.css`               |
| Cenas 3D                             | `src/three/scenes/*.ts`                   |

`en.ts` é tipado contra `pt.ts`: se faltar uma tradução, o build falha.

## Rotas e idiomas

| Página      | URL             |
| ----------- | --------------- |
| Home        | `/`             |
| Privacidade | `/privacidade`  |
| Cookies     | `/cookies`      |

O idioma não faz parte da URL. Ordem de escolha: `?lang=pt|en` (link compartilhável; o parâmetro é removido após a leitura) → escolha salva no seletor (`localStorage`) → idioma do navegador (`pt*`/`en*`) → português. Robôs de busca sempre recebem PT. Os endereços antigos (`/pt`, `/en`, `/en/privacy`…) redirecionam para os novos (ver `vercel.json`).

O build gera um HTML por rota com título, descrição, canonical, Open Graph e JSON-LD (em PT).

## Formulário de agendamento → Google Forms

O formulário envia para `POST /api/contact`. A função revalida os dados com o mesmo schema Zod do frontend, aplica honeypot + tempo mínimo de preenchimento e encaminha a solicitação para um **Google Form** da conta `teralabb@gmail.com`. O site não grava nada em banco de dados próprio.

**Configuração (uma vez):**

1. Na conta `teralabb@gmail.com`, crie um Google Form com 7 perguntas de **texto** (resposta curta ou parágrafo), nesta ordem: Nome completo · Empresa · E-mail · Telefone/WhatsApp · Áreas de interesse · Descrição da necessidade · Informações adicionais. Opcional: uma 8ª pergunta "Idioma".
   - Não marque "Coletar endereços de e-mail" nem exija login, e não use validação de resposta nas perguntas.
2. Em **Respostas → ⋮ → Receber notificações por e-mail de novas respostas**, ative as notificações. (Opcional: vincule a uma planilha.)
3. Em **⋮ → Gerar link preenchido automaticamente**, preencha cada campo com um valor qualquer e copie o link. Ele terá o formato
   `https://docs.google.com/forms/d/e/<GFORM_ID>/viewform?usp=pp_url&entry.111=...&entry.222=...`
4. Copie o `GFORM_ID` e cada `entry.NNN` para as variáveis de ambiente (`.env` local e **Vercel → Settings → Environment Variables**):

```
GFORM_ID=1FAIpQL...
GFORM_ENTRY_NAME=entry.111
GFORM_ENTRY_COMPANY=entry.222
GFORM_ENTRY_EMAIL=entry.333
GFORM_ENTRY_PHONE=entry.444
GFORM_ENTRY_INTERESTS=entry.555
GFORM_ENTRY_DESCRIPTION=entry.666
GFORM_ENTRY_EXTRA=entry.777
GFORM_ENTRY_LANG=entry.888   # opcional
```

Enquanto essas variáveis não existirem, o endpoint responde `503` e o formulário mostra a mensagem de falha com o e-mail de contato como alternativa.

> Observação: o Google Forms **armazena** as respostas na conta da TERA. A política de privacidade já descreve o Google como operador.

## Analytics e cookies

- Defina `VITE_GA_ID` (GA4). O script do Google **só é carregado depois que o visitante aceita** cookies de análise; rejeitar ou revogar desliga a coleta e apaga os cookies `_ga*`.
- Eventos: `page_view`, `section_view`, `cta_click`, `menu_open`, `unit_interaction`, `project_view`, `form_start`, `form_step`, `form_submit`, `form_error`, `language_switch`.
- Search Console: defina `VITE_GSC_VERIFICATION` com o código da meta tag de verificação.

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework detectado: Vite). `vercel.json` já define build, rewrites da SPA, redirects dos endereços antigos com idioma e cabeçalhos de segurança.
2. Cadastre as variáveis de ambiente (acima) em Production e Preview.
3. Cada push na `main` publica em produção; outros branches geram ambientes de preview.
4. Aponte o domínio `www.terahubs.com.br` para o projeto (HTTPS automático). Se o domínio mudar, atualize `origin` em `src/seo/routes.json`, `src/config/site.ts` e `public/robots.txt`.

## Marca

- As logomarcas em `src/brand/Logo.tsx` foram transcritas do arquivo oficial de identidade (símbolo + "tera" em Space Grotesk Bold; nome em blocos nas cores da TERA KIDS). **Não redesenhar.**
- TERA LAB e TERA STUDIO são extensões tipográficas da marca principal (STUDIO em branco gelo `#F4F6FA`).
- Paleta: `#0A1633` · `#2EE6B0` · `#F4F6FA` · KIDS: `#2F6BFF` · `#FFB020` · `#FF5A5F`. Tipografia: Manrope.

## Portfólio

Todos os projetos publicados são **conceitos** e aparecem identificados assim no cartão e no modal. O modelo já suporta `executed`, `prototype` e `concept` (`status` em `projects.items`). Ao cadastrar projetos reais, troque a arte generativa (`ProjectArt`) por imagens e nunca marque como `executed` algo que não foi entregue.

## Pendências antes da publicação

- [ ] Criar o Google Form e configurar as variáveis `GFORM_*` (teste um envio real em produção).
- [ ] Criar a propriedade GA4 e definir `VITE_GA_ID`; verificar o domínio no Search Console.
- [x] Domínio `www.terahubs.com.br` configurado na Vercel.
- [ ] **Revisão jurídica** das políticas em `src/content/legal.ts` (rascunho técnico).
- [ ] Validar as logomarcas de TERA KIDS, LAB e STUDIO com os arquivos finais aprovados.
- [ ] Informar redes sociais oficiais em `src/config/site.ts`, se houver.
- [ ] Testar em dispositivos reais (iOS/Android) e navegadores (Chrome, Safari, Firefox, Edge).
