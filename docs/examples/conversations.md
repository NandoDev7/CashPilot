# Examples — Conversations

## Status

Defined

---

# Objetivo

Documentar exemplos de conversas entre usuários e o CashPilot.

Estes exemplos servem como referência de comportamento para:

- Conversation Layer;
- AI Interpreter;
- respostas geradas;
- validação de fluxos.

---

# Princípios Gerais

Durante uma conversa, o CashPilot deve:

- entender a intenção do usuário;
- solicitar informações ausentes;
- confirmar ações importantes;
- nunca inventar informações;
- explicar resultados de forma simples.

---

# Example 1 — Registrar Receita

## Usuário

```
Recebi meu salário de R$4000.
```

---

## Interpretação esperada

Intent:

```
CREATE_INCOME
```

Dados:

```json
{
  "description": "Salário",
  "amount": 4000,
  "type": "FIXED"
}
```

---

## Resposta esperada

```
Confirma o registro da receita?

Descrição:
Salário

Valor:
R$4000
```

---

# Example 2 — Registrar Despesa

## Usuário

```
Gastei R$50 no almoço.
```

---

## Interpretação esperada

Intent:

```
CREATE_EXPENSE
```

Dados:

```json
{
  "description": "Almoço",
  "amount": 50,
  "category": "FOOD"
}
```

---

## Resposta esperada

```
Confirma registrar uma despesa de R$50 em Alimentação?
```

---

# Example 3 — Compra Parcelada

## Usuário

```
Comprei um notebook de R$3000 em 10 vezes no Nubank.
```

---

## Interpretação esperada

Intent:

```
CREATE_INSTALLMENT_PURCHASE
```

Dados:

```json
{
  "description": "Notebook",
  "totalAmount": 3000,
  "installments": 10,
  "creditCard": "Nubank"
}
```

---

## Processamento esperado

Sistema calcula:

```
Parcela mensal:
R$300
```

---

## Resposta esperada

```
Confirma registrar esta compra?

Produto:
Notebook

Valor total:
R$3000

Parcelas:
10x de R$300

Cartão:
Nubank
```

---

# Example 4 — Simulação de Compra

## Usuário

```
Posso comprar um iPhone de R$7000 em 12 vezes?
```

---

## Interpretação esperada

Intent:

```
SIMULATE_PURCHASE
```

---

## Dados necessários

Sistema deve verificar:

- valor;
- quantidade de parcelas;
- renda atual;
- compromissos existentes.

---

## Caso faltem dados

Resposta:

```
Consigo analisar isso.

Antes, preciso saber:

- Qual sua renda mensal?
- Você já possui parcelas ou compromissos atuais?
```

---

## Resultado esperado

Exemplo:

```
A compra criaria uma parcela aproximada de R$583/mês.

Seu comprometimento mensal aumentaria de 25% para 35%.

Recomendação:

A compra é possível, mas exige atenção ao orçamento.
```

---

# Example 5 — Usuário fornece informação incompleta

## Usuário

```
Comprei um celular parcelado.
```

---

## Interpretação esperada

Intent:

```
CREATE_INSTALLMENT_PURCHASE
```

---

## Dados faltantes

- valor;
- quantidade de parcelas;
- forma de pagamento.

---

## Resposta esperada

```
Consigo registrar essa compra.

Preciso de algumas informações:

- Qual foi o valor?
- Em quantas vezes você parcelou?
- Usou algum cartão específico?
```

---

# Example 6 — Consulta Financeira

## Usuário

```
Como está minha situação financeira?
```

---

## Interpretação esperada

Intent:

```
CONSULT_FINANCIAL_STATUS
```

---

## Processamento

Sistema consulta:

- receitas;
- despesas;
- compromissos;
- projeções.

---

## Resposta esperada

```
Resumo financeiro:

Receitas:
R$5000

Despesas:
R$2800

Compromissos futuros:
R$600

Disponível estimado:
R$1600
```

---

# Example 7 — Informação que não deve ser criada

## Usuário

```
Acho que vou ganhar mais R$1000 mês que vem.
```

---

## Comportamento incorreto

Não criar:

```
Income + R$1000
```

---

## Comportamento correto

Resposta:

```
Entendi que existe uma possibilidade de aumento de renda.

Caso isso seja confirmado, posso simular o impacto no seu planejamento financeiro.
```

---

# Example 8 — Pedido fora do domínio

## Usuário

```
Qual a previsão do tempo hoje?
```

---

## Resposta esperada

```
Posso ajudar com questões relacionadas ao seu planejamento financeiro.
```

---

# Regras para Conversas

Toda conversa deve:

- manter contexto;
- evitar respostas genéricas;
- pedir informações quando necessário;
- explicar o motivo das perguntas;
- não assumir dados.

---

# Considerações Finais

Estes exemplos representam o comportamento esperado do CashPilot.

Eles servem como referência para desenvolvimento, testes e evolução dos prompts da Inteligência Artificial.