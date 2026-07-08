# Specification — Cash Flow

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas ao cálculo e análise do fluxo de caixa no CashPilot.

O fluxo de caixa representa a movimentação financeira do usuário ao longo do tempo, considerando entradas, saídas e compromissos futuros.

---

# Conceito

Fluxo de caixa é a representação da diferença entre recursos recebidos e recursos comprometidos em determinado período.

O cálculo básico é:

```
Receitas - Despesas - Compromissos = Fluxo Disponível
```

---

# Responsabilidade

O módulo de fluxo de caixa deve permitir:

- calcular disponibilidade financeira;
- analisar períodos futuros;
- considerar parcelas futuras;
- apoiar simulações;
- fornecer dados para recomendações.

---

# Modelo Conceitual

O Cash Flow é composto por:

```
CashFlow

period
incomeTotal
expenseTotal
commitmentTotal
availableAmount
createdAt
```

---

# Campos

## period

Período analisado.

Exemplos:

```
2026-01
2026-02
```

Obrigatório:

Sim

---

## incomeTotal

Total de receitas no período.

Exemplo:

```
5000.00
```

Origem:

Income

---

## expenseTotal

Total de despesas realizadas no período.

Exemplo:

```
2500.00
```

Origem:

Expense

---

## commitmentTotal

Total de compromissos futuros no período.

Exemplo:

```
800.00
```

Origem:

Installments e outros compromissos.

---

## availableAmount

Valor disponível após considerar todas as movimentações.

Cálculo:

```
incomeTotal - expenseTotal - commitmentTotal
```

---

## createdAt

Data de geração da análise.

---

# Regras de Negócio

## Considerar dados confirmados

O fluxo de caixa deve utilizar apenas informações registradas e confirmadas.

Não considerar:

- estimativas da IA;
- previsões sem confirmação;
- dados presumidos.

---

## Períodos futuros

O sistema deve permitir projeções futuras.

Exemplo:

Usuário possui:

```
Salário:
R$4000

Parcelas futuras:
R$500/mês
```

Projeção:

```
Próximo mês:

Receita:
4000

Compromissos:
500

Disponível:
3500
```

---

## Separação entre realizado e previsto

O sistema deve diferenciar:

## Realizado

Valores que já aconteceram.

Exemplo:

```
Compra realizada hoje.
```

---

## Previsto

Valores futuros conhecidos.

Exemplo:

```
Parcela que vence mês que vem.
```

---

# Fluxo de Cálculo

```
Buscar receitas

↓

Buscar despesas

↓

Buscar compromissos futuros

↓

Agrupar por período

↓

Calcular saldo disponível

↓

Retornar análise
```

---

# Exemplos

## Situação saudável

Dados:

```
Receitas:
5000

Despesas:
2500

Parcelas:
500
```

Resultado:

```
Disponível:
2000
```

---

## Situação comprometida

Dados:

```
Receitas:
3000

Despesas:
2500

Parcelas:
800
```

Resultado:

```
Disponível:
-300
```

Interpretação:

O usuário possui comprometimento acima da capacidade informada.

---

# Integração com Simulações

O fluxo de caixa deve permitir cenários temporários.

Exemplo:

Usuário:

```
Posso comprar um notebook de R$3000 em 10 vezes?
```

O sistema deve:

1. Criar cenário temporário.
2. Adicionar parcela simulada.
3. Recalcular fluxo futuro.
4. Retornar impacto.

A simulação não altera dados reais.

---

# Integração com Financial Engine

O Financial Engine utiliza o fluxo de caixa para:

- análises;
- projeções;
- recomendações;
- alertas.

---

# Integração com IA

A IA não calcula o fluxo de caixa.

Ela apenas:

- solicita análise;
- recebe resultado;
- explica ao usuário.

---

# Casos de Uso

## Consultar disponibilidade

Usuário:

```
Quanto vou ter disponível no próximo mês?
```

Sistema:

Calcula baseado nos dados registrados.

---

## Avaliar compra

Usuário:

```
Posso comprar um celular parcelado?
```

Sistema:

Analisa impacto no fluxo futuro.

---

# Casos Inválidos

## Ausência de renda

Usuário não informou receitas.

Resultado:

Sistema deve informar que não possui dados suficientes.

---

## Dados incompletos

Exemplo:

Compra parcelada sem quantidade de parcelas.

Resultado:

Solicitar informação.

---

# Testes Necessários

Devem existir testes para:

- cálculo de saldo;
- múltiplas receitas;
- múltiplas despesas;
- parcelas futuras;
- projeções mensais;
- cenários negativos;
- simulações temporárias.

---

# Considerações Finais

O fluxo de caixa é o principal mecanismo de análise financeira do CashPilot.

Ele permite que o sistema deixe de ser apenas um registrador de informações e passe a auxiliar usuários na tomada de decisões futuras.