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
