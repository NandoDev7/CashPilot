# Specification — Simulation

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas às simulações financeiras no CashPilot.

Uma simulação representa um cenário hipotético utilizado para analisar o impacto de uma possível decisão financeira antes que ela aconteça.

---

# Conceito

Uma simulação permite que o usuário avalie uma situação futura sem alterar seus dados financeiros reais.

Exemplos:

- comprar um produto;
- assumir uma nova parcela;
- aumentar uma fonte de renda;
- reduzir uma despesa.

---

# Responsabilidade

O módulo de simulação deve permitir:

- criar cenários temporários;
- aplicar alterações hipotéticas;
- recalcular impacto financeiro;
- apresentar resultados;
- auxiliar decisões.

---

# Princípio Fundamental

Simulações nunca alteram dados permanentes.

Exemplo:

Usuário:

```
Posso comprar um notebook?
```

O sistema:

```
Cria cenário temporário

↓

Analisa impacto

↓

Retorna resultado

↓

Descarta cenário
```

---

# Modelo de Dados

Uma simulação possui:

```
Simulation

id
userId
type
description
inputData
resultData
createdAt
expiresAt
```

---

# Campos

## id

Identificador único da simulação.

Tipo:

```
UUID
```

Obrigatório:

Sim

---

## userId

Usuário responsável pela simulação.

Obrigatório:

Sim

---

## type

Tipo de simulação.

Valores possíveis:

```
PURCHASE
INCOME_CHANGE
EXPENSE_CHANGE
CUSTOM
```

---

## description

Descrição do cenário.

Exemplo:

```
Compra de notebook
```

Obrigatório:

Sim

---

## inputData

Dados utilizados na simulação.

Exemplo:

```json
{
    "amount": 3000,
    "installments": 10
}
```

---

## resultData

Resultado calculado.

Exemplo:

```json
{
    "monthlyImpact": 300,
    "commitmentRate": 15
}
```

---

## createdAt

Data de criação.

---

## expiresAt

Data de validade do cenário.

---

# Tipos de Simulação

## Purchase Simulation

Simula uma compra.

Exemplo:

```
Produto:
Celular

Valor:
7000

Parcelas:
12
```

---

## Income Change Simulation

Simula alteração de receita.

Exemplo:

```
Minha renda aumentará R$1000.
```

---

## Expense Change Simulation

Simula alteração de despesas.

Exemplo:

```
Vou cancelar uma assinatura de R$50.
```

---

# Fluxo de Simulação

```
Usuário apresenta cenário

↓

AI Interpreter identifica intenção

↓

Sistema coleta dados necessários

↓

Simulation criada

↓

Financial Engine calcula impacto

↓

Resultado retornado

↓

IA explica ao usuário
```

---

# Regras de Negócio

## Não persistência financeira

Uma simulação nunca cria:

- receita real;
- despesa real;
- compra real;
- parcela real.

---

## Dados necessários

O sistema deve solicitar informações ausentes.

Exemplo:

Usuário:

```
Posso comprar um carro?
```

Sistema:

```
Qual o valor?
Será financiado?
Qual entrada?
Qual prazo?
```

---

## Resultado baseado em dados reais

A análise deve utilizar:

- receitas registradas;
- despesas registradas;
- compromissos existentes.

Não utilizar:

- suposições;
- dados inventados;
- informações não confirmadas.

---

# Resultado Esperado

Uma simulação deve retornar:

- impacto mensal;
- impacto futuro;
- alteração no comprometimento;
- avaliação financeira.

---

# Exemplo Completo

Usuário:

```
Posso comprar um iPhone de R$7000 em 12 vezes?
```

Entrada:

```json
{
    "amount": 7000,
    "installments": 12
}
```

Processamento:

```
Parcela:
583.33

Comprometimento atual:
25%

Novo comprometimento:
35%
```

Resultado:

```json
{
    "status": "ATTENTION",
    "message": "Compra possível, porém aumenta o comprometimento mensal."
}
```

---

# Integrações

## Financial Engine

Responsável por:

- cálculos;
- projeções;
- análise.

---

## AI Interpreter

Responsável por:

- entender intenção;
- coletar dados.

---

## Conversation Layer

Responsável por:

- conduzir perguntas;
- apresentar resultado.

---

# Casos Inválidos

## Compra sem valor

Entrada:

```
Quero comprar um celular parcelado.
```

Resultado:

Solicitar valor.

---

## Parcelas inválidas

Entrada:

```
10 parcelas de valor desconhecido.
```

Resultado:

Solicitar informações.

---

# Testes Necessários

Devem existir testes para:

- criação de simulação;
- compra parcelada;
- alteração de renda;
- alteração de despesas;
- cenários negativos;
- garantia de não persistência.

---

# Considerações Finais

A simulação é uma das principais funcionalidades estratégicas do CashPilot.

Ela transforma o sistema de um simples controle financeiro em uma ferramenta de apoio à tomada de decisão.