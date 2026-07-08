# Specification — Installments

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas ao gerenciamento de compras parceladas no CashPilot.

Uma compra parcelada representa um compromisso financeiro futuro criado a partir de uma aquisição dividida em múltiplos pagamentos.

---

# Conceito

Uma compra parcelada é uma transação financeira onde o valor total de uma compra é dividido em parcelas que serão pagas ao longo do tempo.

Exemplo:

Compra:

```
Notebook
Valor:
R$3000

Parcelas:
10x

Valor mensal:
R$300
```

Essa compra gera 10 compromissos financeiros futuros.

---

# Responsabilidade

O módulo de parcelamentos deve permitir:

- registrar compras parceladas;
- calcular valor das parcelas;
- acompanhar parcelas futuras;
- relacionar compras com cartões;
- alimentar projeções financeiras.

---

# Modelo de Dados

Uma compra parcelada possui:

```
InstallmentPurchase

id
userId
creditCardId
description
totalAmount
installmentAmount
numberOfInstallments
interestRate
purchaseDate
createdAt
updatedAt
```

---

# Campos

## id

Identificador único da compra parcelada.

Tipo:

```
UUID
```

Obrigatório:

Sim

---

## userId

Usuário proprietário da compra.

Obrigatório:

Sim

Regra:

Uma compra nunca pode pertencer a outro usuário.

---

## creditCardId

Cartão utilizado na compra.

Obrigatório:

Não

Observação:

O usuário pode informar a compra sem associar um cartão.

---

## description

Descrição da compra.

Exemplos:

```
Notebook
Celular
Curso online
```

Obrigatório:

Sim

---

## totalAmount

Valor total da compra.

Exemplo:

```
3000.00
```

Obrigatório:

Sim

Regras:

- deve ser maior que zero;
- não pode ser negativo.

---

## installmentAmount

Valor individual de cada parcela.

Exemplo:

```
300.00
```

Obrigatório:

Sim

Regra:

Deve representar o impacto mensal da compra.

---

## numberOfInstallments

Quantidade total de parcelas.

Exemplo:

```
10
```

Obrigatório:

Sim

Regras:

- deve ser maior que zero;
- deve ser um número inteiro.

---

## interestRate

Taxa de juros aplicada.

Exemplo:

```
5%
```

Obrigatório:

Não

Observação:

Quando não informado, considerar compra sem juros.

---

## purchaseDate

Data da compra.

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

# Entidade Installment

Cada compra parcelada gera parcelas individuais.

Modelo:

```
Installment

id
purchaseId
number
amount
dueDate
status
createdAt
```

---

# Campos da Parcela

## number

Número da parcela.

Exemplo:

```
1/10
```

---

## amount

Valor da parcela.

Exemplo:

```
300.00
```

---

## dueDate

Data prevista para pagamento.

---

## status

Estados possíveis:

```
PENDING
PAID
OVERDUE
```

---

# Regras de Negócio

## Geração de parcelas

Ao criar uma compra parcelada:

O sistema deve gerar todas as parcelas futuras.

Exemplo:

Compra:

```
12x R$100
```

Resultado:

```
Parcela 1 - Janeiro
Parcela 2 - Fevereiro
...
Parcela 12 - Dezembro
```

---

## Não alterar despesas existentes

Uma compra parcelada não deve ser registrada como uma única despesa no valor total.

Errado:

```
Despesa:
R$3000
```

Correto:

```
Compromissos:
12 parcelas de R$250
```

---

## Compras futuras

Parcelas ainda não pagas devem impactar:

- fluxo de caixa;
- comprometimento financeiro;
- projeções.

---

## Juros

Quando existir juros:

O sistema deve armazenar:

- valor informado;
- taxa aplicada;
- impacto final.

---

# Fluxo de Criação

```
Usuário informa compra

↓

AI Interpreter identifica dados

↓

Sistema valida informações

↓

Usuário confirma

↓

InstallmentPurchase criada

↓

Parcelas são geradas

↓

Financial Engine considera compromissos futuros
```

---

# Casos de Uso

## Compra sem juros

Entrada:

```
Comprei uma TV de R$2400 em 12 vezes.
```

Resultado:

```
Valor mensal:
R$200

Parcelas:
12
```

---

## Compra com juros

Entrada:

```
Comprei um celular de R$2000 parcelado com 10% de juros.
```

Resultado:

Sistema calcula impacto total considerando juros informados.

---

# Casos Inválidos

## Quantidade de parcelas inválida

Entrada:

```
numberOfInstallments = 0
```

Resultado:

Erro de validação.

---

## Valor negativo

Entrada:

```
totalAmount = -1000
```

Resultado:

Erro de validação.

---

# Integrações

## Financial Engine

Utiliza parcelas para:

- projeções;
- comprometimento mensal;
- análise de compra.

---

## Credit Card

Relaciona compras ao cartão utilizado.

---

## AI Interpreter

Responsável por extrair:

- produto;
- valor;
- parcelas;
- juros.

---

# Testes Necessários

Devem existir testes para:

- criação de compra parcelada;
- geração de parcelas;
- cálculo de valor mensal;
- associação com cartão;
- compras com juros;
- validação de parcelas inválidas.

---

# Considerações Finais

Compras parceladas são uma das principais fontes de compromissos financeiros futuros.

O CashPilot deve tratar parcelamentos como obrigações contínuas e não apenas como gastos realizados no momento da compra.