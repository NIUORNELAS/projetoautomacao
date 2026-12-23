# projetoautomacao

Projeto de automacao de testes de API desenvolvido durante um treinamento de Git e Playwright.

Os testes utilizam o Playwright para enviar requisicoes HTTP, validam os codigos de resposta e verificam o contrato dos dados recebidos com Zod.

## Tecnologias

- Node.js
- TypeScript
- Playwright Test
- Zod
- dotenv

## Estrutura do projeto

```text
src/
  api/
    clients/
      users.api.ts       # Metodos para requisicoes relacionadas a usuarios
  schemas/
    users.schema.ts      # Schemas de validacao das respostas
tests/
  api/
    users.spec.ts        # Testes da API de usuarios
playwright.config.ts     # Configuracao do Playwright
tsconfig.json            # Configuracao do TypeScript
```

## Requisitos

- Node.js 18 ou superior
- npm

## Instalacao

Na raiz do projeto, instale as dependencias:

```bash
npm install
```

## Configuracao

A URL base da API deve ser informada pela variavel de ambiente `API_BASE_URL`.

Crie um arquivo `.env` na raiz do projeto:

```env
API_BASE_URL=https://sua-api.example.com
```

O arquivo `.env` nao deve ser versionado. Ele ja esta incluido no `.gitignore`.

## Executando os testes

Execute toda a suite:

```bash
npx playwright test
```

Execute apenas os testes da API de usuarios:

```bash
npx playwright test tests/api/users.spec.ts
```

Execute os testes em modo interativo:

```bash
npx playwright test --ui
```

## Relatorios

O projeto gera um relatorio HTML em `playwright-report/`.

```bash
npx playwright show-report
```

Quando um teste falha, o Playwright pode manter:

- trace de execucao em `test-results/`
- relatorio HTML em `playwright-report/`

## Cobertura atual

Os testes de usuarios verificam:

- resposta HTTP 200 e header `Content-Type`
- formato da lista de usuarios
- quantidade de usuarios e total retornado
- campos e tipos dos dados com Zod
- dados do primeiro usuario
- resposta HTTP 404 para um usuario inexistente
- mensagem de erro contendo `not found`
