# ADR 003 — Financial Engine como Núcleo das Regras Financeiras

## Status

Aceito

---

# Contexto

O CashPilot tem como objetivo auxiliar usuários em decisões financeiras utilizando inteligência artificial.

Para isso, o sistema precisa realizar:

- cálculos financeiros;
- projeções futuras;
- simulações;
- análises de comprometimento;
- recomendações baseadas em dados.

Essas operações precisam ser confiáveis e consistentes.

Deixar essas responsabilidades sob controle da IA ou distribuídas entre diferentes partes do sistema poderia gerar:

- resultados inconsistentes;
- dificuldade de testes;
- regras duplicadas;
- comportamento imprevisível.

---

# Decisão

Será criado um componente central chamado Financial Engine.

O Financial Engine será responsável por todas as regras e cálculos financeiros do CashPilot.

Nenhum outro componente poderá implementar regras financeiras.

---

# Responsabilidades

O Financial Engine será responsável por:

## Cálculos

Exemplos:

- fluxo de caixa;
- parcelas;
- comprometimento mensal;
- projeções futuras.

---

## Simulações

Exemplos:

- compra parcelada;
- alteração de renda;
- novos compromissos;
- cenários futuros.

---

## Análises

Exemplos:

- capacidade de compra;
- impacto financeiro;
- risco de comprometimento;
- comparação de cenários.

---

## Recomendações

O Financial Engine deverá produzir recomendações baseadas em regras explícitas.

Exemplo:

Entrada:

```
Renda mensal: R$5000

Compromissos atuais: R$2500

Nova parcela: R$1000
```

Resultado:

```
Novo comprometimento: 70%

Recomendação:
Avaliar cuidadosamente antes de assumir o compromisso.
```

---

# Arquitetura

O fluxo será:

```
Usuário

↓

AI Interpreter

↓

Application Layer

↓

Financial Engine

↓

Resultado Estruturado

↓

AI Interpreter

↓

Usuário
```

---

# Restrições

O Financial Engine:

Não deve:

- receber mensagens em linguagem natural;
- conversar com usuários;
- acessar diretamente o banco;
- depender de modelo de IA.

---

# Motivação

A separação permite:

- regras centralizadas;
- testes confiáveis;
- evolução independente;
- substituição da IA;
- maior segurança financeira.

---

# Exemplos de Responsabilidades

## Correto

Financial Engine:

```
calculateMonthlyCommitment()
simulateInstallmentPurchase()
analyzePurchaseImpact()
```

---

## Incorreto

Controller:

```
if(income > expenses)
{
    approvePurchase()
}
```

---

IA:

```
"Você pode comprar porque parece caber no orçamento."
```

---

# Consequências Positivas

- Alta confiabilidade.
- Fácil manutenção.
- Melhor cobertura de testes.
- Clareza arquitetural.
- Separação entre comunicação e decisão.

---

# Consequências Negativas

- Maior esforço inicial.
- Necessidade de criar uma camada adicional.
- Algumas decisões simples precisarão passar pelo Engine.

---

# Evolução

Novas regras financeiras deverão ser adicionadas ao Financial Engine.

Toda mudança significativa deve:

- atualizar regras de negócio;
- adicionar testes;
- registrar alterações arquiteturais quando necessário.

---

# Considerações Finais

O Financial Engine representa o conhecimento financeiro do CashPilot.

A inteligência artificial torna a interação natural.

O Financial Engine garante que as decisões sejam baseadas em regras, dados e cálculos confiáveis.