# Examples — Financial Recommendations

## Status

Defined

---

# Objetivo

Documentar exemplos de recomendações financeiras geradas pelo CashPilot.

As recomendações representam uma interpretação dos dados financeiros calculados pelo sistema.

---

# Princípios Gerais

As recomendações do CashPilot devem:

- utilizar dados reais cadastrados pelo usuário;
- explicar o motivo da recomendação;
- apresentar impactos financeiros;
- evitar decisões absolutas;
- permitir que o usuário tome a decisão final.

---

# Responsabilidade

A geração de recomendações envolve:

```
Financial Engine

↓

Dados calculados

↓

Recommendation Layer

↓

AI Response
```

A IA é responsável pela comunicação.

O sistema é responsável pela análise.

---

# Exemplo 1 — Compra possível com segurança

## Cenário

Usuário:

```
Posso comprar um notebook de R$3000?
```

Dados:

```
Renda:
R$5000

Compromissos atuais:
R$500

Nova parcela:
R$250
```

---

## Resultado do sistema

```
Impacto mensal:
Baixo

Comprometimento:
15%
```

---

## Resposta esperada

```
A compra parece compatível com sua situação atual.

Após adicionar essa parcela:

Seu comprometimento mensal ficaria em aproximadamente 15% da sua renda.

Ainda é importante considerar outros gastos que não estão registrados.
```

---

# Exemplo 2 — Compra exige atenção

## Cenário

Usuário:

```
Posso comprar um celular de R$7000?
```

Dados:

```
Renda:
R$4000

Nova parcela:
R$583

Compromissos atuais:
R$1000
```

---

## Resultado do sistema

```
Impacto:
Moderado

Comprometimento aumentado
```

---

## Resposta esperada

```
Essa compra aumenta significativamente seus compromissos mensais.

Após considerar a nova parcela, uma parte maior da sua renda ficará comprometida.

Talvez seja interessante avaliar:
- esperar;
- reduzir o valor da compra;
- aumentar o prazo de economia antes da compra.
```

---

# Exemplo 3 — Compra não recomendada pelo cenário atual

## Cenário

Usuário:

```
Quero financiar uma compra de R$10000.
```

Dados:

```
Renda:
R$3000

Compromissos:
R$2800
```

---

## Resultado do sistema

```
Disponibilidade financeira insuficiente.
```

---

## Resposta esperada

```
Com os dados informados, essa compra teria um impacto muito elevado no seu orçamento.

Atualmente seus compromissos já representam grande parte da sua renda.

Considere revisar essa decisão ou reorganizar seus compromissos antes.
```

---

# Exemplo 4 — Usuário possui poucas informações

## Cenário

Usuário:

```
Devo comprar isso?
```

---

## Problema

Não existem dados suficientes.

---

## Resposta esperada

```
Consigo ajudar a analisar essa decisão.

Preciso entender melhor:

- qual é o valor da compra?
- será à vista ou parcelado?
- qual sua renda mensal?
- você possui parcelas atuais?
```

---

# Exemplo 5 — Redução de gastos

## Cenário

Usuário:

```
Estou gastando muito.
```

---

## Análise

Sistema identifica:

```
Categoria com maior crescimento:
Lazer

Aumento:
40%
```

---

## Resposta esperada

```
Analisando seus gastos recentes, a categoria lazer teve o maior aumento.

Nos últimos meses ela passou a representar uma parte maior do seu orçamento.

Talvez seja interessante revisar esses gastos.
```

---

# Exemplo 6 — Aumento de renda

## Cenário

Usuário:

```
Vou ganhar R$1000 a mais por mês.
```

---

## Análise

Sistema cria simulação.

---

## Resposta esperada

```
Considerando esse aumento de renda:

Sua disponibilidade mensal aumentaria aproximadamente R$1000.

Esse valor poderia ser utilizado para:
- aumentar sua reserva;
- reduzir compromissos;
- planejar novos objetivos.
```

---

# Exemplo 7 — Usuário quer uma resposta absoluta

## Usuário

```
Compro ou não compro?
```

---

## Resposta incorreta

```
Não compre.
```

---

## Resposta correta

```
Com base nos dados atuais, essa compra aumentaria seu comprometimento financeiro.

Minha análise indica que seria uma decisão que exige atenção.

A decisão final depende também das suas prioridades pessoais.
```

---

# Regras de Comunicação

As recomendações devem:

## Evitar

- "Você está fazendo errado."
- "Nunca compre isso."
- "Você deve fazer isso."

---

## Preferir

- "Com base nos seus dados..."
- "O impacto estimado seria..."
- "Uma alternativa seria..."
- "Considere avaliar..."

---

# Níveis de Recomendação

O sistema pode classificar resultados como:

```
SAFE

ATTENTION

RISK
```

---

# SAFE

Indica baixo impacto financeiro.

---

# ATTENTION

Indica necessidade de avaliação.

---

# RISK

Indica alto comprometimento financeiro.

---

# Considerações Finais

As recomendações do CashPilot devem ajudar o usuário a tomar melhores decisões sem substituir sua autonomia.

O objetivo é transformar dados financeiros em entendimento e consciência.