# CashPilot - Registro de Progresso

## Status Atual
**Data**: 2026-07-08
**Fase Atual**: Fase 1 - Configuração e Infraestrutura Base ✅ CONCLUÍDA
**Próxima Fase**: Fase 2 - Autenticação

---

## Resumo do Projeto

O CashPilot é um copiloto financeiro conversacional implementado com:
- **Backend**: Node.js + TypeScript + Express
- **Banco de Dados**: SQLite + Prisma ORM
- **Autenticação**: JWT
- **Testes**: Vitest
- **Arquitetura**: Baseada em domínio (modules/[domínio])

---

## Metodologia

O projeto utiliza **Specification-Driven Development (SDD)**.
Toda implementação deve seguir a documentação em `docs/`.

**Ordem obrigatória de trabalho**:
1. Leia o README
2. Leia toda a documentação em `docs/`
3. Leia os ADRs
4. Leia a Task correspondente
5. Verifique dependências
6. Implemente apenas o que foi especificado
7. Execute os testes
8. Atualize a documentação caso necessário

**Fonte da verdade** (prioridade):
1. Business Rules
2. Requirements
3. Architecture
4. Tasks
5. README

---

## Task Atual: Task 001 - Financial Core

### Status: EM ANDAMENTO

**Objetivo**: Implementar o núcleo financeiro inicial do CashPilot

**Critérios de Aceitação**:
- ✅ Configuração do projeto base
- ✅ Modelagem inicial do banco
- ⏳ Autenticação (JWT básico)
- ⏳ Cadastro de receitas
- ⏳ Cadastro de despesas
- ⏳ Cadastro de cartões
- ⏳ Cadastro de compras parceladas
- ⏳ Cadastro de compromissos financeiros

---

## Fases de Implementação

### ✅ Fase 1: Configuração e Infraestrutura Base - CONCLUÍDA

**O que foi criado**:

#### Configuração
- package.json com dependências
- tsconfig.json com strict mode e path aliases
- vitest.config.ts para testes
- .env.example e .env
- .gitignore

#### Banco de Dados
- prisma/schema.prisma com todas as entidades
- Migration inicial criada e aplicada
- Database client singleton (src/shared/database/client.ts)

#### Camada Compartilhada
- Logger (src/shared/logger/index.ts) - Abstração com níveis
- Erros (src/shared/errors/AppError.ts) - Classes customizadas
- HTTP Response (src/shared/http/response.ts) - Utilitários padronizados
- Autenticação JWT (src/shared/auth/jwt.ts)
- Password hash (src/shared/auth/password.ts)
- Middleware de autenticação (src/shared/http/middlewares/auth.middleware.ts)
- Configuração centralizada (src/config/index.ts)

#### Aplicação
- app.ts - Configuração do Express
- server.ts - Ponto de entrada com graceful shutdown

#### Estrutura de Módulos
- Pastas criadas para todos os módulos:
  - user/
  - financial-profile/
  - income/
  - expense/
  - credit-card/
  - installment/
  - financial-commitment/
  - financial-engine/

#### Validação
- ✅ TypeScript compilando sem erros
- ✅ Dependências instaladas
- ✅ Prisma client gerado
- ✅ Migration aplicada
- ✅ Servidor iniciando com sucesso
- ✅ Health check funcionando

---

### ⏳ Fase 2: Autenticação - PRÓXIMA

**O que precisa ser implementado**:

1. **Entidade User** (src/modules/user/entities/User.ts)
   - Campos: id, name, email, password, createdAt, updatedAt

2. **UserRepository** (src/modules/user/repositories/UserRepository.ts)
   - Métodos: create, findByEmail, findById

3. **Use Cases**:
   - CreateUser (src/modules/user/use-cases/CreateUser.ts)
   - AuthenticateUser (src/modules/user/use-cases/AuthenticateUser.ts)

4. **UserController** (src/modules/user/controllers/UserController.ts)
   - Rotas: POST /users, POST /users/login

5. **Testes**:
   - Testes unitários de entidades
   - Testes de integração de use cases
   - Testes E2E de endpoints

**Regras de Negócio**:
- Email deve ser único
- Senha deve ser hashada com bcrypt
- Autenticação gera token JWT
- Token contém userId e email

---

### ⏳ Fase 3: Financial Profile

**O que precisa ser implementado**:

1. **Entidade FinancialProfile**
2. **FinancialProfileRepository**
3. **Use Cases**: CreateFinancialProfile, GetFinancialProfile
4. **FinancialProfileController**
5. **Integração**: Criar FinancialProfile automaticamente ao criar User
6. **Testes**

---

### ⏳ Fase 4: Financial Engine Básico

**O que precisa ser implementado**:

**Validadores** (src/modules/financial-engine/validators/):
- AmountValidator - Validação de valores positivos
- DateValidator - Validação de datas
- OwnershipValidator - Validação de propriedade
- InstallmentValidator - Validação de quantidade de parcelas

**Geradores** (src/modules/financial-engine/generators/):
- InstallmentGenerator - Geração de parcelas futuras

**Testes**: Testes unitários de todos os validadores e geradores

**Regra**: Financial Engine focado apenas em conceitos financeiros. Não adicionar validações genéricas.

---

### ⏳ Fase 5: Income

**O que precisa ser implementado**:

1. **Entidade Income**
2. **IncomeRepository**
3. **Use Cases**: CreateIncome, ListIncomes, UpdateIncome, DeleteIncome
4. **IncomeController**
5. **Rotas protegidas** com middleware de autenticação
6. **Testes**

**Regras de Negócio**:
- Valor deve ser positivo
- Pertence exclusivamente ao usuário
- Usa validações do Financial Engine

---

### ⏳ Fase 6: Expense

Similar à Income, com regras equivalentes.

---

### ⏳ Fase 7: Credit Card

**O que precisa ser implementado**:

1. **Entidade CreditCard**
2. **CreditCardRepository**
3. **Use Cases**: CreateCreditCard, ListCreditCards, UpdateCreditCard, DeleteCreditCard
4. **CreditCardController**
5. **Rotas protegidas**
6. **Testes**

**Regras de Negócio**:
- NÃO armazenar dados sensíveis (número completo, CVV, senha)
- Limite informado pelo usuário (não validação bancária)
- Pertence exclusivamente ao usuário

---

### ⏳ Fase 8: Installment Purchase

**O que precisa ser implementado**:

1. **Entidades**: InstallmentPurchase, Installment
2. **Repositories**: InstallmentPurchaseRepository, InstallmentRepository
3. **Use Cases**: CreateInstallmentPurchase (com geração automática de parcelas), etc.
4. **InstallmentController**
5. **Rotas protegidas**
6. **Testes**

**Regras de Negócio**:
- Geração automática de parcelas usando InstallmentGenerator
- Cada parcela gera compromisso futuro
- Validações do Financial Engine

---

### ⏳ Fase 9: Financial Commitment

Similar aos outros módulos.

---

### ⏳ Fase 10: Integração e Testes Finais

- Configurar todas as rotas
- Implementar health check completo
- Testes E2E dos endpoints críticos
- Validação de critérios de aceitação

---

## Decisões Técnicas Importantes

### Banco de Dados
- **SQLite com Prisma** para desenvolvimento
- Arquitetura permite migração futura para PostgreSQL
- Exclusão física (não soft delete nesta fase)

### Autenticação
- **JWT básico** (sem refresh token nesta fase)
- Middleware de proteção por rota
- Token expira em 24h

### Logging
- **Abstração customizada** (shared/logger)
- Evitar console.log espalhado
- Níveis configuráveis via LOG_LEVEL

### Testes
- **Implementar testes junto com cada módulo**
- Fluxo: Implementação → Testes → Próximo módulo
- Três níveis: unitários, integração, E2E

### Estrutura
- **Arquitetura baseada em domínio**
- Cada módulo: entities, repositories, use-cases, controllers
- Path aliases configurados (@modules, @shared, @config)

### Financial Engine
- **Focado em conceitos financeiros**
- Não adicionar validações genéricas
- Contém: validações financeiras, geração de parcelas
- Futuramente: cálculos e análises financeiras

---

## Arquivos Importantes para Continuar

**Documentação**:
- README.md - Visão geral do projeto
- AGENTS.md - Guia para agentes de IA
- docs/tasks/financial-core.md - Task atual
- docs/business-rules.md - Regras de negócio (prioridade máxima)
- docs/architecture.md - Arquitetura
- docs/domain-model.md - Modelo de domínio
- docs/database.md - Banco de dados
- docs/api.md - API

**Especificações**:
- docs/specs/expense.md
- docs/specs/income.md
- docs/specs/credit-card.md
- docs/specs/installments.md

**ADRs**:
- docs/adr/sdd.md - Metodologia SDD
- docs/adr/ai-role.md - Papel da IA
- docs/adr/financial-engine.md - Financial Engine
- docs/adr/financial-profile.md - Perfil Financeiro

**Código**:
- src/config/index.ts - Configurações
- src/shared/ - Camada compartilhada
- prisma/schema.prisma - Schema do banco

---

## Comandos Úteis

```bash
# Instalar dependências
npm install

# Gerar Prisma Client
npx prisma generate

# Executar migrations
npx prisma migrate dev

# Desenvolvimento
npm run dev

# Build
npm run build

# Testes
npm test

# TypeScript check
npx tsc --noEmit
```

---

## Prompt para Continuar em Nova Sessão

Use este prompt ao iniciar uma nova sessão:

```
Eu estou trabalhando no projeto CashPilot, um copiloto financeiro conversacional.

ESTADO ATUAL:
- Fase 1 (Configuração e Infraestrutura) está CONCLUÍDA
- Próxima fase: Fase 2 (Autenticação)

O QUE FOI FEITO:
- Configuração do projeto Node.js + TypeScript + Express
- Banco de dados SQLite com Prisma (schema completo criado)
- Camada compartilhada (logger, erros, auth, HTTP response)
- Estrutura de módulos baseada em domínio criada
- Servidor base funcionando com health check

O QUE PRECISA SER FEITO AGORA:
Implementar a Fase 2: Autenticação

TAREFAS ESPECÍFICAS:
1. Criar entidade User (src/modules/user/entities/User.ts)
2. Criar UserRepository (src/modules/user/repositories/UserRepository.ts)
3. Implementar CreateUser use case
4. Implementar AuthenticateUser use case
5. Criar UserController
6. Configurar rotas POST /users e POST /users/login
7. Escrever testes do módulo

REGRAS IMPORTANTES:
- Seguir Specification-Driven Development (SDD)
- Consultar docs/business-rules.md (prioridade máxima)
- Implementar testes junto com cada módulo
- Não adicionar funcionalidades fora do escopo
- Usar JWT para autenticação (já configurado em shared/auth)
- Hash de senhas com bcrypt (já configurado em shared/auth/password)
- Seguir padrões de código em docs/coding-standards.md

ARQUITETURA:
- Cada módulo: entities/, repositories/, use-cases/, controllers/
- Validações: Controller (input), Use Case (negócio), Financial Engine (financeiro)
- Logger: usar shared/logger (evitar console.log)
- Erros: usar classes de shared/errors

Leia o arquivo PROGRESS.md para mais detalhes sobre o estado atual do projeto.
```

---

## Notas

- **Soft Delete**: Não implementado nesta fase (exclusão física)
- **Refresh Token**: Não implementado nesta fase (JWT básico apenas)
- **Financial Engine**: Apenas validações e geração de parcelas nesta fase
- **Open Finance**: Não implementado
- **Integração IA/WhatsApp**: Não implementado nesta fase

---

## Última Atualização

**Data**: 2026-07-08
**Responsável**: Devin AI
**Status**: Fase 1 concluída, aguardando início da Fase 2
