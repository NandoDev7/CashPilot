# Padrões de Código

## Objetivo

Este documento define os padrões de desenvolvimento utilizados no CashPilot.

O objetivo é garantir consistência, legibilidade, facilidade de manutenção e qualidade técnica durante toda a evolução do projeto.

Todos os desenvolvedores e agentes de IA devem seguir estas regras.

---

# Princípios Gerais

O código deve priorizar:

- simplicidade;
- clareza;
- legibilidade;
- baixo acoplamento;
- responsabilidades bem definidas;
- facilidade de testes.

Código mais simples e compreensível deve ser preferido em relação a soluções excessivamente complexas.

---

# Linguagem

## TypeScript

O projeto utilizará TypeScript como linguagem principal.

O uso de JavaScript puro deve ser evitado.

---

# Tipagem

## Regra

Toda variável, função e retorno importante deve possuir tipagem explícita quando isso melhorar a compreensão do código.

Evitar:

```typescript
let data = {};
```

Preferir:

```typescript
let financialProfile: FinancialProfile = {};
```

---

# Estrutura de Código

O projeto deve seguir separação por responsabilidade.

Estrutura sugerida:

```
src/

├── controllers/
├── services/
├── repositories/
├── entities/
├── use-cases/
├── modules/
├── routes/
├── database/
├── utils/
└── tests/
```

---

# Responsabilidades

## Controllers

Responsáveis por:

- receber requisições;
- validar entrada;
- chamar casos de uso;
- retornar respostas.

Não devem possuir regras de negócio.

---

## Services

Responsáveis por:

- executar operações específicas;
- coordenar regras de aplicação.

---

## Use Cases

Responsáveis pelos fluxos principais do sistema.

Exemplos:

- RegisterExpense;
- CreateInstallmentPurchase;
- SimulatePurchase.

---

## Entities

Representam conceitos do domínio.

Exemplos:

- User;
- FinancialProfile;
- Expense;
- Income.

---

## Repositories

Responsáveis pela comunicação com persistência.

Não devem conter regras de negócio.

---

# Nomenclatura

## Variáveis

Utilizar nomes descritivos.

Evitar:

```typescript
const x = 10;
```

Preferir:

```typescript
const installmentAmount = 10;
```

---

## Funções

Funções devem representar ações.

Preferir verbos:

```typescript
calculateCashFlow()

createExpense()

updateFinancialProfile()
```

---

## Classes

Utilizar PascalCase.

Exemplo:

```typescript
FinancialEngine
```

---

## Arquivos

Utilizar nomes descritivos.

Exemplo:

```
financial-profile.service.ts
```

---

# Organização de Funções

Funções devem:

- possuir uma única responsabilidade;
- ser pequenas;
- evitar muitos parâmetros;
- evitar efeitos colaterais inesperados.

---

# Tratamento de Erros

Erros devem ser tratados de forma explícita.

Evitar:

```typescript
try {

} catch {

}
```

sem tratamento.

---

# Logs

Logs devem:

- possuir contexto;
- ajudar na investigação;
- evitar informações sensíveis.

Nunca registrar:

- senhas;
- dados bancários;
- tokens;
- informações privadas.

---

# Variáveis de Ambiente

Informações sensíveis devem utilizar variáveis de ambiente.

Exemplo:

```
DATABASE_URL
JWT_SECRET
AI_MODEL
```

Nunca armazenar:

- chaves;
- senhas;
- tokens.

diretamente no código.

---

# Banco de Dados

A aplicação não deve acessar o banco diretamente fora da camada de persistência.

Fluxo correto:

```
Controller

↓

Use Case

↓

Repository

↓

Database
```

---

# Regras de Negócio

Regras financeiras devem existir somente no domínio ou Financial Engine.

Nunca colocar regras dentro de:

- controllers;
- rotas;
- componentes de IA.

---

# Inteligência Artificial

A IA deve ser tratada como uma dependência externa.

O código deve permitir substituir:

- modelo;
- provedor;
- estratégia de interpretação.

---

# Testabilidade

Código deve ser escrito considerando testes.

Preferir:

- funções puras;
- dependências injetadas;
- baixo acoplamento.

---

# Comentários

Comentários devem explicar decisões importantes.

Evitar comentários que apenas descrevem o código.

Ruim:

```typescript
// soma valores
total = a + b;
```

Bom:

```typescript
// O cálculo considera apenas compromissos confirmados pelo usuário.
```

---

# Código Gerado por IA

Código produzido por agentes de IA deve:

- seguir estes padrões;
- possuir testes quando aplicável;
- ser revisado antes de integração;
- não criar novas arquiteturas sem aprovação.

---

# Git

## Commits

Commits devem ser pequenos e objetivos.

Preferir:

```
feat: add expense registration
fix: correct installment calculation
docs: update financial rules
```

---

## Branches

Sugestão:

```
main

develop

feature/nome-da-feature

fix/nome-do-problema
```

---

# Pull Requests

Toda alteração relevante deve:

- explicar o objetivo;
- informar requisitos relacionados;
- informar testes realizados.

---

# Dependências

Novas dependências devem ser adicionadas apenas quando:

- resolverem um problema real;
- reduzirem complexidade;
- forem mantidas ativamente.

---

# Princípio Final

Antes de adicionar código, deve existir uma compreensão clara do problema.

O CashPilot deve evoluir através de decisões conscientes, não apenas através de implementação rápida.

Código simples, previsível e bem estruturado é prioridade.