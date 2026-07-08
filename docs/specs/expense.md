# Specification — Expense

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas ao gerenciamento de despesas no CashPilot.

Uma despesa representa uma saída financeira realizada ou planejada pelo usuário.

---

# Conceito

Uma despesa é um registro financeiro que representa um valor utilizado pelo usuário para adquirir um produto, serviço ou realizar qualquer pagamento.

Exemplos:

- alimentação;
- transporte;
- lazer;
- contas;
- compras;
- serviços.

---

# Responsabilidade

O módulo de despesas deve permitir:

- registrar despesas;
- consultar despesas;
- categorizar despesas;
- analisar impacto financeiro;
- utilizar informações para projeções futuras.

---

# Modelo de Dados

Uma despesa possui:

```
Expense

id
userId
description
amount
category
date
createdAt
updatedAt
```

---

# Campos

## id

Identificador único da despesa.

Tipo:

```
UUID
```

Obrigatório:

Sim

---

## userId

Identificador do usuário proprietário da despesa.

Obrigatório:

Sim

Regra:

Uma despesa nunca pode pertencer a outro usuário.

---

## description

Descrição da despesa.

Exemplos:

```
Almoço
Conta de internet
Cinema
```

Obrigatório:

Sim

---

## amount

Valor financeiro da despesa.

Exemplo:

```
50.00
```

Obrigatório:

Sim

Regras:

- deve ser maior que zero;
- não pode possuir valor negativo.

---

## category

Categoria da despesa.

Exemplos:

```
FOOD
TRANSPORT
HOUSING
ENTERTAINMENT
HEALTH
OTHER
```

Obrigatório:

Sim

---

## date

Data em que a despesa ocorreu ou ocorrerá.

Obrigatório:

Sim

---

## createdAt

Data de criação do registro.

Obrigatório:

Sim

---

## updatedAt

Data da última alteração.

Obrigatório:

Sim

---

# Regras de Negócio

## Valor positivo

Uma despesa sempre deve possuir valor maior que zero.

Inválido:

```
amount = -100
```

Válido:

```
amount = 100
```

---

## Proprietário

Uma despesa pertence exclusivamente ao usuário que criou o registro.

Nenhum usuário pode:

- visualizar;
- alterar;
- excluir

despesas de outro usuário.

---

## Dados explícitos

O sistema nunca deve criar uma despesa baseado em suposição.

Exemplo:

Usuário:

```
Tenho costume de gastar R$500 com comida.
```

Isso não cria uma despesa automaticamente.

---

## Confirmação

Quando uma despesa for criada através de conversa, o sistema deve confirmar os dados antes do registro definitivo.

Exemplo:

Usuário:

```
Gastei 50 reais no mercado.
```

Sistema:

```
Confirma registrar uma despesa de R$50 na categoria Alimentação?
```

---

# Fluxo de Criação

```
Usuário informa despesa

↓

AI Interpreter identifica dados

↓

Sistema valida informações

↓

Usuário confirma

↓

Expense é criado

↓

Financial Profile é atualizado
```

---

# Validações

Antes de salvar:

Validar:

- existência do usuário;
- valor válido;
- categoria válida;
- data válida;
- descrição preenchida.

---

# Integrações

A despesa será utilizada por:

## Financial Engine

Para:

- cálculo de fluxo de caixa;
- comprometimento financeiro;
- projeções.

---

## AI Interpreter

Para:

- identificar intenção;
- extrair informações.

---

## Conversation Layer

Para:

- confirmar registros;
- solicitar dados faltantes.

---

# Casos de Uso

## Registrar despesa

Entrada:

```
Comprei comida por R$40
```

Resultado:

```
Expense criada

Categoria:
Food

Valor:
40
```

---

## Consultar despesas

Entrada:

```
Quanto gastei esse mês?
```

Resultado:

Sistema consulta despesas do usuário e retorna análise.

---

# Casos Inválidos

## Valor negativo

Entrada:

```
amount = -50
```

Resultado:

Erro de validação.

---

## Sem descrição

Entrada:

```
amount = 100
description = null
```

Resultado:

Solicitar informação.

---

# Testes Necessários

Devem existir testes para:

- criação de despesa;
- validação de valor;
- validação de usuário;
- categorização;
- confirmação antes de salvar;
- consulta de despesas.

---

# Considerações Finais

A entidade Expense representa uma das principais fontes de dados financeiros do CashPilot.

Sua implementação deve priorizar:

- segurança dos dados;
- precisão;
- rastreabilidade;
- integração com o Financial Engine.