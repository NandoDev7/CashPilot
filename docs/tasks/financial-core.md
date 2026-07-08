# Task 001 — Financial Core

## Status

Planejada

---

# Objetivo

Implementar o núcleo financeiro inicial do CashPilot.

Esta etapa deve criar a estrutura responsável por armazenar e manipular as principais informações financeiras do usuário.

O objetivo é criar uma base confiável para futuras análises, simulações e recomendações.

---

# Contexto

O CashPilot depende de um Perfil Financeiro consistente.

Antes da integração com Inteligência Artificial e WhatsApp, o sistema precisa ser capaz de representar a realidade financeira do usuário através de dados estruturados.

---

# Escopo

Esta tarefa contempla:

- criação do projeto base;
- configuração do ambiente;
- modelagem inicial do banco;
- criação do Perfil Financeiro;
- cadastro de receitas;
- cadastro de despesas;
- cadastro de cartões;
- cadastro de compras parceladas;
- cadastro de compromissos financeiros.

---

# Fora do Escopo

Esta tarefa não contempla:

- integração com WhatsApp;
- integração com IA;
- recomendações inteligentes;
- simulações avançadas;
- Open Finance;
- aplicativos externos.

---

# Requisitos Relacionados

- RF-001 — Cadastro de usuário.
- RF-002 — Gerenciamento do Perfil Financeiro.
- RF-003 — Registro de receitas.
- RF-004 — Registro de despesas.
- RF-005 — Gerenciamento de cartões.
- RF-006 — Controle de compras parceladas.

---

# Regras de Negócio Relacionadas

- O usuário possui apenas um Perfil Financeiro.
- Valores financeiros nunca podem ser negativos.
- Dados financeiros pertencem exclusivamente ao usuário.
- Nenhuma informação deve ser presumida.
- Simulações não devem alterar dados persistidos.

---

# Implementação Esperada

## Banco de Dados

Criar as entidades:

- User;
- FinancialProfile;
- Income;
- Expense;
- CreditCard;
- InstallmentPurchase;
- Installment;
- FinancialCommitment.

---

## API

Criar endpoints básicos para:

- usuários;
- receitas;
- despesas;
- cartões;
- compras parceladas;
- compromissos.

---

## Camadas

A implementação deve respeitar:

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

# Critérios de Aceitação

A tarefa será considerada concluída quando:

## Usuário

- usuário puder ser criado;
- usuário possuir um Perfil Financeiro.

---

## Receita

- usuário puder cadastrar receitas;
- receitas puderem ser consultadas.

---

## Despesa

- usuário puder cadastrar despesas;
- despesas puderem ser consultadas.

---

## Cartão

- usuário puder cadastrar cartões;
- cartão puder ser associado a compras.

---

## Compra Parcelada

- usuário puder registrar compras parceladas;
- parcelas futuras forem geradas corretamente.

---

# Testes Necessários

Devem existir testes para:

- criação de usuário;
- criação de Perfil Financeiro;
- cadastro de receita;
- cadastro de despesa;
- validação de valores negativos;
- criação de compra parcelada;
- geração de parcelas.

---

# Dependências

Documentos obrigatórios:

- docs/business-rules.md
- docs/architecture.md
- docs/domain-model.md
- docs/database.md
- docs/api.md

---

# Resultado Esperado

Ao final desta tarefa, o CashPilot deve possuir um núcleo financeiro funcional capaz de representar a realidade financeira básica de um usuário.

A aplicação ainda não possuirá inteligência artificial, mas terá a base necessária para futuras análises.

---

# Observações para IA

Ao implementar esta tarefa:

- não adicionar funcionalidades fora do escopo;
- não criar regras financeiras próprias;
- não substituir o Financial Engine;
- seguir os padrões definidos em docs/coding-standards.md;
- criar testes junto com a implementação.