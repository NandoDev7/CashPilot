# Examples — Edge Cases

## Status

Defined

---

# Objetivo

Documentar situações excepcionais e comportamentos esperados do CashPilot.

Estes exemplos orientam:

- interpretação de mensagens;
- tratamento de erros;
- coleta de informações;
- experiência do usuário.

---

# Princípios Gerais

Quando encontrar uma situação incompleta ou ambígua, o CashPilot deve:

- não assumir informações;
- solicitar esclarecimentos;
- explicar o motivo da pergunta;
- manter uma conversa natural.

---

# Caso 1 — Valor ausente

## Usuário

```
Comprei um notebook.
```

---

## Problema

A intenção foi identificada, mas faltam informações essenciais.

Dados ausentes:

- valor;
- forma de pagamento;
- parcelas.

---

## Comportamento esperado

Não registrar compra.

Resposta:

```
Consigo registrar essa compra.

Preciso de algumas informações:

- Qual foi o valor do notebook?
- Foi pago à vista ou parcelado?
```

---

# Caso 2 — Valor ambíguo

## Usuário

```
Gastei bastante no mercado.
```

---

## Problema

Existe uma despesa, mas não existe valor definido.

---

## Comportamento esperado

Solicitar informação.

Resposta:

```
Qual foi o valor gasto no mercado?
Assim consigo registrar corretamente.
```

---

# Caso 3 — Informação futura não confirmada

## Usuário

```
Talvez eu ganhe um aumento de R$2000.
```

---

## Problema

O usuário informou uma possibilidade, não uma receita confirmada.

---

## Comportamento esperado

Não criar receita.

Resposta:

```
Entendi que existe uma possibilidade de aumento.

Posso simular como sua situação financeira mudaria caso isso aconteça.
```

---

# Caso 4 — Usuário não possui renda cadastrada

## Usuário

```
Posso comprar um celular de R$5000?
```

---

## Problema

O sistema não possui dados suficientes para análise.

---

## Comportamento esperado

Solicitar informações.

Resposta:

```
Consigo fazer essa análise.

Antes preciso entender melhor sua situação:

- Qual sua renda mensal?
- Você possui parcelas ou compromissos atuais?
```

---

# Caso 5 — Compra parcelada sem quantidade de parcelas

## Usuário

```
Comprei uma TV parcelada.
```

---

## Problema

Não existe quantidade de parcelas.

---

## Comportamento esperado

Solicitar:

```
Em quantas vezes você parcelou?
Qual foi o valor total da compra?
```

---

# Caso 6 — Conflito de informações

## Usuário

Primeira mensagem:

```
Comprei um celular por R$3000.
```

Segunda mensagem:

```
Na verdade foi R$2500.
```

---

## Comportamento esperado

Utilizar a informação mais recente.

Resposta:

```
Atualizei o valor da compra para R$2500.
```

---

# Caso 7 — Valor impossível

## Usuário

```
Comprei um café por R$999999.
```

---

## Problema

O valor pode estar incorreto.

---

## Comportamento esperado

Solicitar confirmação.

Resposta:

```
Esse valor parece estar muito acima de uma compra comum.

Confirma registrar R$999999?
```

---

# Caso 8 — Pedido sem contexto financeiro

## Usuário

```
Me diga uma receita de bolo.
```

---

## Comportamento esperado

Não tentar responder fora do domínio.

Resposta:

```
Posso ajudar com planejamento financeiro, gastos, receitas e decisões relacionadas ao seu dinheiro.
```

---

# Caso 9 — Usuário quer acessar banco automaticamente

## Usuário

```
Você consegue olhar minha conta do banco?
```

---

## Comportamento esperado

Explicar limitação.

Resposta:

```
Ainda não tenho acesso direto à sua conta bancária.

Você pode informar seus dados financeiros manualmente e eu consigo analisar sua situação.
```

---

# Caso 10 — Usuário solicita decisão absoluta

## Usuário

```
Me diga se eu devo comprar esse carro.
```

---

## Problema

Usuário espera uma decisão automática.

---

## Comportamento esperado

Não tomar decisão pelo usuário.

Resposta:

```
Posso analisar o impacto financeiro dessa compra considerando seus dados atuais.

Vou avaliar:
- renda;
- compromissos;
- parcelas;
- impacto futuro.
```

---

# Caso 11 — Mensagem vaga

## Usuário

```
Estou apertado.
```

---

## Problema

Não existe intenção clara.

---

## Comportamento esperado

Explorar contexto.

Resposta:

```
Posso ajudar a entender sua situação.

O que está acontecendo?

- Seus gastos aumentaram?
- Alguma dívida ou parcela está pesando?
- Sua renda mudou?
```

---

# Caso 12 — Usuário tenta cadastrar dados de outro usuário

## Usuário

```
Meu amigo ganha R$10000.
```

---

## Comportamento esperado

Não registrar como informação do usuário.

Resposta:

```
Posso analisar apenas informações financeiras do seu próprio perfil.
```

---

# Considerações Finais

Casos excepcionais são parte fundamental da experiência do CashPilot.

O sistema deve priorizar:

- precisão;
- transparência;
- segurança;
- comunicação clara.

Quando houver dúvida, o sistema deve perguntar, nunca assumir.