# Specification — Credit Card

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas ao gerenciamento de cartões de crédito no CashPilot.

Um cartão representa um meio de pagamento que pode gerar compromissos financeiros futuros.

---

# Conceito

Um cartão de crédito representa uma linha de crédito disponibilizada ao usuário por uma instituição financeira.

O CashPilot utiliza o cartão como uma fonte de contexto para analisar:

- compras realizadas;
- parcelas futuras;
- comprometimento financeiro;
- capacidade de pagamento.

---

# Responsabilidade

O módulo de cartões deve permitir:

- cadastrar cartões;
- identificar cartões utilizados em compras;
- acompanhar limite informado pelo usuário;
- analisar comprometimentos associados.

---

# Modelo de Dados

Um cartão possui:

```
CreditCard

id
userId
name
bank
limit
closingDay
dueDay
createdAt
updatedAt
```

---

# Campos

## id

Identificador único do cartão.

Tipo:

```
UUID
```

Obrigatório:

Sim

---

## userId

Identificador do usuário proprietário.

Obrigatório:

Sim

Regra:

Um cartão pertence exclusivamente ao usuário que cadastrou.

---

## name

Nome personalizado do cartão.

Exemplos:

```
Nubank
Cartão principal
Cartão viagens
```

Obrigatório:

Sim

---

## bank

Instituição financeira associada.

Exemplos:

```
Nubank
Itaú
Inter
```

Obrigatório:

Não

Observação:

O usuário pode informar ou não essa informação.

---

## limit

Limite disponível informado pelo usuário.

Exemplo:

```
5000.00
```

Obrigatório:

Não

Regras:

- não pode ser negativo;
- representa apenas informação fornecida pelo usuário.

---

## closingDay

Dia de fechamento da fatura.

Exemplo:

```
10
```

Obrigatório:

Não

---

## dueDay

Dia de vencimento da fatura.

Exemplo:

```
20
```

Obrigatório:

Não

---

## createdAt

Data de criação.

Obrigatório:

Sim

---

## updatedAt

Data da última alteração.

Obrigatório:

Sim

---

# Regras de Negócio

## Dados fornecidos pelo usuário

O CashPilot não possui acesso automático ao cartão.

Informações como:

- limite;
- banco;
- datas;
- gastos;

devem ser fornecidas pelo usuário.

---

## Segurança

O sistema nunca deve armazenar:

- número completo do cartão;
- CVV;
- senha;
- dados de autenticação bancária.

---

## Limite

O limite informado:

- serve como contexto;
- não representa validação bancária real;
- pode estar desatualizado.

---

## Proprietário

Um cartão nunca pode ser utilizado por outro usuário.

---

# Fluxo de Criação

```
Usuário informa cartão

↓

Sistema valida informações

↓

Usuário confirma

↓

CreditCard é criado

↓

Pode ser utilizado em compras
```

---

# Integração com Compras Parceladas

Um cartão pode possuir diversas compras.

Exemplo:

```
CreditCard

    ↓

InstallmentPurchase

    ↓

Installments
```

---

# Casos de Uso

## Cadastro de cartão

Entrada:

```
Tenho um cartão Nubank com limite de R$3000.
```

Resultado:

```
Cartão criado:

Nome:
Nubank

Limite:
3000
```

---

## Compra utilizando cartão

Entrada:

```
Comprei um celular usando Nubank.
```

Resultado:

Sistema associa a compra ao cartão informado.

---

# Casos Inválidos

## Limite negativo

Entrada:

```
limit = -500
```

Resultado:

Erro de validação.

---

## Cartão de outro usuário

Entrada:

Usuário A tenta utilizar cartão do usuário B.

Resultado:

Operação rejeitada.

---

# Testes Necessários

Devem existir testes para:

- criação de cartão;
- validação de limite;
- associação com usuário;
- associação com compras;
- proteção de dados sensíveis.

---

# Considerações Finais

O cartão de crédito no CashPilot não representa uma conexão bancária.

Ele representa uma informação financeira fornecida pelo usuário para permitir análises e projeções.

O sistema deve sempre tratar esses dados como contexto informado, nunca como uma fonte bancária oficial.