# Como Retomar o Projeto CashPilot em Nova Sessão

## Instruções Rápidas

### 1. Leia o Progresso Atual
Abra o arquivo `PROGRESS.md` para entender o estado atual do projeto.

### 2. Use o Prompt Padrão
Copie e cole o prompt abaixo ao iniciar uma nova sessão com a IA:

```
Eu estou trabalhando no projeto CashPilot, um copiloto financeiro conversacional.

ESTADO ATUAL:
- Fase 1 (Configuração e Infraestrutura) está CONCLUÍDA
- Fase 2 (Autenticação) está CONCLUÍDA
- Próxima fase: Fase 3 (Financial Profile)

O QUE FOI FEITO:
- Configuração do projeto Node.js + TypeScript + Express
- Banco de dados SQLite com Prisma (schema completo criado)
- Camada compartilhada (logger, erros, auth, HTTP response)
- Estrutura de módulos baseada em domínio criada
- Servidor base funcionando com health check
- Módulo de autenticação completo (User entity, repository, use cases, controller)
- Endpoints POST /api/v1/users e POST /api/v1/users/login funcionando
- 28 testes passando (unitários + E2E)

O QUE PRECISA SER FEITO AGORA:
Implementar a Fase 3: Financial Profile

TAREFAS ESPECÍFICAS:
1. Criar entidade FinancialProfile
2. Criar FinancialProfileRepository
3. Implementar CreateFinancialProfile use case
4. Implementar GetFinancialProfile use case
5. Criar FinancialProfileController
6. Configurar rota GET /financial-profile
7. Integrar criação automática de FinancialProfile ao criar User
8. Escrever testes do módulo

REGRAS IMPORTANTES:
- Seguir Specification-Driven Development (SDD)
- Consultar docs/business-rules.md (prioridade máxima)
- Implementar testes junto com cada módulo
- Não adicionar funcionalidades fora do escopo
- FinancialProfile deve ser criado automaticamente ao criar User
- Usar middleware de autenticação para rotas protegidas
- Seguir padrões de código em docs/coding-standards.md

ARQUITETURA:
- Cada módulo: entities/, repositories/, use-cases/, controllers/
- Validações: Controller (input), Use Case (negócio), Financial Engine (financeiro)
- Logger: usar shared/logger (evitar console.log)
- Erros: usar classes de shared/errors

Leia o arquivo PROGRESS.md para mais detalhes sobre o estado atual do projeto.
```

### 3. Documentação Importante
Antes de continuar, a IA deve ler:
- `PROGRESS.md` - Estado detalhado do projeto
- `AGENTS.md` - Guia para agentes de IA
- `docs/tasks/financial-core.md` - Task atual
- `docs/business-rules.md` - Regras de negócio (PRIORIDADE MÁXIMA)
- `docs/architecture.md` - Arquitetura

### 4. Comandos Iniciais
Se necessário, execute:
```bash
npm install
npx prisma generate
npm run dev
```

---

## Checklist de Retomada

Ao iniciar uma nova sessão:

- [ ] Ler PROGRESS.md
- [ ] Usar o prompt padrão acima
- [ ] Verificar se o servidor ainda funciona (npm run dev)
- [ ] Verificar se o banco de dados está conectado
- [ ] Continuar da fase onde parou

---

## Arquivos Chave para Referência

**Progresso**:
- `PROGRESS.md` - Registro detalhado do progresso

**Documentação**:
- `README.md` - Visão geral
- `AGENTS.md` - Guia para agentes
- `docs/tasks/financial-core.md` - Task atual
- `docs/business-rules.md` - Regras de negócio

**Código**:
- `src/config/index.ts` - Configurações
- `src/shared/` - Camada compartilhada
- `prisma/schema.prisma` - Schema do banco

---

## Notas

- O projeto usa Specification-Driven Development (SDD)
- Nunca pule etapas da documentação
- Sempre consulte business-rules.md antes de implementar
- Implemente testes junto com cada módulo
- Use o logger compartilhado (evitar console.log)
- Siga a arquitetura baseada em domínio

## IMPORTANTE: Atualização de Progresso

**Ao final de cada sessão, a IA DEVE:**

1. **Atualizar o PROGRESS.md**:
   - Marcar a fase atual como CONCLUÍDA
   - Atualizar a data
   - Definir a próxima fase
   - Adicionar o número total de testes
   - Adicionar o status da build (TypeScript)
   - Documentar tudo o que foi implementado na fase

2. **Atualizar o SESSION_RESUME.md**:
   - Atualizar o "ESTADO ATUAL" no prompt padrão
   - Atualizar "O QUE FOI FEITO" com as implementações da sessão
   - Atualizar "O QUE PRECISA SER FEITO AGORA" com a próxima fase
   - Atualizar "TAREFAS ESPECÍFICAS" com as tarefas da próxima fase

3. **Verificar qualidade**:
   - Executar `npx tsc --noEmit` para garantir TypeScript sem erros
   - Executar `npm test -- --run` para garantir todos os testes passando
   - Documentar qualquer problema ou observação

**Este processo é OBRIGATÓRIO ao final de cada sessão para garantir continuidade perfeita.**
