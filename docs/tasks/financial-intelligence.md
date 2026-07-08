# Task 005 — Financial Intelligence

## Status

Planejada

---

# Objetivo

Implementar a camada de inteligência financeira do CashPilot.

Esta etapa deve permitir que o sistema analise a situação financeira do usuário, faça projeções futuras e forneça suporte para tomada de decisões.

---

# Contexto

O diferencial do CashPilot não é apenas registrar informações financeiras.

O objetivo principal é ajudar usuários a entender o impacto das suas decisões antes de comprometer seu dinheiro.

Exemplos:

- "Posso comprar esse celular?"
- "Vale a pena parcelar essa compra?"
- "Como ficará meu próximo mês?"
- "Essa nova parcela compromete meu orçamento?"

Essas análises devem ser realizadas pelo Financial Engine.

---

# Escopo

Esta tarefa contempla:

- criação do Financial Engine;
- análise de fluxo financeiro;
- cálculo de comprometimento;
- projeções futuras;
- simulações;
- recomendações baseadas em regras.

---

# Fora do Escopo

Esta tarefa não contempla:

- interpretação de linguagem natural;
- integração com WhatsApp;
- criação de modelos de IA;
- acesso automático a bancos;
- Open Finance.

---

# Requisitos Relacionados

- RF-011 — Análise financeira.
- RF-012 — Simulações.
- RF-013 — Projeções futuras.
- RF-014 — Recomendações personalizadas.

---

# Responsabilidades do Financial Engine

O Financial Engine deve:

- receber dados estruturados;
- aplicar regras financeiras;
- realizar cálculos;
- gerar resultados explicáveis.

---

# Funcionalidades

## Análise de Fluxo de Caixa

O sistema deve calcular:

```
Receitas - Despesas - Compromissos
```

Resultado:

- saldo disponível;
- comprometimento atual;
- previsão futura.

---

## Análise de Compra

Entrada:

```
Valor:
Forma de pagamento:
Parcelas:
Juros:
Perfil Financeiro:
```

Saída:

```
Impacto mensal:

Novo comprometimento:

Avaliação:

Recomendação:
```

---

## Simulação de Compra

A simulação deve:

- criar um cenário temporário;
- adicionar novos compromissos;
- calcular impacto;
- retornar resultado.

Nenhum dado permanente deve ser alterado.

---

## Projeção Financeira

O sistema deve permitir prever:

- próximos meses;
- impacto de parcelas futuras;
- mudanças de renda;
- novos compromissos.

---

# Modelo de Resultado

O Financial Engine deve retornar dados estruturados.

Exemplo:

```json
{
    "analysis": {
        "monthlyImpact": 500,
        "commitmentRate": 35
    },
    "recommendation": {
        "level": "attention",
        "reason": "High monthly commitment"
    }
}
```

A IA apenas transforma esse resultado em uma resposta natural.

---

# Regras Iniciais

As regras devem considerar:

- renda conhecida;
- despesas conhecidas;
- compromissos ativos;
- parcelas futuras.

O sistema nunca deve considerar:

- informações estimadas;
- dados não confirmados;
- suposições.

---

# Arquitetura

Fluxo:

```
AI Interpreter

↓

Application Layer

↓

Financial Engine

↓

Structured Result

↓

AI Interpreter

↓

User Response
```

---

# Separação de Responsabilidades

## Financial Engine

Responsável por:

- cálculo;
- análise;
- regras;
- decisão baseada em dados.

---

## IA

Responsável por:

- comunicação;
- explicação;
- conversa.

---

# Critérios de Aceitação

A tarefa será considerada concluída quando:

- fluxo financeiro puder ser calculado;
- compras puderem ser simuladas;
- impacto futuro puder ser projetado;
- recomendações forem geradas por regras;
- resultados forem explicáveis.

---

# Testes Necessários

Criar testes para:

- cálculo de saldo;
- comprometimento mensal;
- compra parcelada;
- compra com juros;
- aumento de renda;
- redução de renda;
- cenários extremos.

---

# Dependências

Documentos obrigatórios:

- docs/business-rules.md
- docs/architecture.md
- docs/domain-model.md
- docs/adr/financial-engine.md

---

# Resultado Esperado

Ao final desta tarefa, o CashPilot deixará de ser apenas um sistema de registro financeiro.

Ele será capaz de analisar cenários e auxiliar usuários na tomada de decisões financeiras.

---

# Observações para IA

Ao implementar esta tarefa:

- não usar IA para cálculos;
- não criar regras sem documentação;
- sempre retornar resultados explicáveis;
- criar testes para cada regra;
- manter o Financial Engine independente.