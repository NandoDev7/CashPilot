# ADR 004 — Perfil Financeiro como Fonte de Contexto

## Status

Aceito

---

# Contexto

O principal objetivo do CashPilot é auxiliar usuários na tomada de decisões financeiras através de conversas naturais.

Para que essas recomendações sejam úteis, o sistema precisa compreender o contexto financeiro do usuário.

Existem duas abordagens possíveis:

**Abordagem 1**

Cada conversa começa do zero.

Toda informação financeira deve ser novamente informada pelo usuário.

**Abordagem 2**

O sistema mantém um Perfil Financeiro persistente que representa o conhecimento acumulado sobre a situação financeira do usuário.

Após analisar ambas as alternativas, optou-se pela segunda abordagem.

---

# Decisão

O CashPilot manterá um Perfil Financeiro persistente para cada usuário.

Esse perfil será utilizado como principal fonte de contexto durante todas as Sessões de Consultoria.

O Perfil Financeiro será atualizado exclusivamente a partir de informações fornecidas ou confirmadas pelo usuário.

O sistema nunca deverá criar, inferir ou presumir informações financeiras.

---

# Motivação

Essa decisão reduz a necessidade de o usuário repetir informações em todas as conversas.

Além disso:

- melhora a experiência do usuário;
- permite recomendações mais contextualizadas;
- reduz perguntas repetitivas;
- torna o sistema progressivamente mais útil;
- aproxima a experiência de uma consultoria financeira real.

---

# O que compõe o Perfil Financeiro

O Perfil Financeiro poderá armazenar informações como:

- receitas;
- despesas;
- cartões de crédito;
- contas;
- compras parceladas;
- compromissos financeiros;
- metas financeiras;
- preferências relevantes;
- histórico de alterações.

Novos elementos poderão ser adicionados conforme a evolução do produto.

---

# Princípios

## O usuário é a única fonte de verdade

Toda informação armazenada deve ter origem em uma declaração explícita do usuário.

---

## Nunca presumir informações

O sistema nunca deve:

- estimar renda;
- estimar despesas;
- presumir cartões;
- criar parcelas automaticamente;
- assumir taxas de juros;
- inferir limites de crédito.

Caso uma informação seja necessária e ainda não exista, o sistema deverá perguntar.

---

## Atualizações exigem confirmação

Sempre que houver indícios de que uma informação mudou, o sistema deverá solicitar confirmação antes de atualizar o Perfil Financeiro.

Exemplo:

Usuário:

> Fui promovido.

Resposta esperada:

> Parabéns! Qual passou a ser sua nova renda mensal?

---

## Evolução contínua

O Perfil Financeiro deve evoluir ao longo do tempo.

Cada nova Sessão de Consultoria pode complementar ou atualizar as informações existentes.

---

## Transparência

Sempre que solicitado, o usuário poderá consultar quais informações fazem parte do seu Perfil Financeiro.

---

# Benefícios

Esta decisão permite que o CashPilot:

- mantenha contexto entre conversas;
- produza recomendações mais relevantes;
- reduza a quantidade de perguntas repetidas;
- personalize análises financeiras;
- evolua naturalmente conforme o uso.

---

# Consequências

## Positivas

- Melhor experiência do usuário.
- Conversas mais naturais.
- Recomendações mais precisas.
- Base sólida para futuras funcionalidades.

## Negativas

- Maior responsabilidade sobre consistência dos dados.
- Necessidade de controlar alterações no Perfil Financeiro.
- Regras adicionais para atualização de informações.

Esses custos são considerados aceitáveis diante dos benefícios obtidos.

---

# Impacto na Arquitetura

Esta decisão influencia diretamente:

- Modelo de Domínio;
- Financial Engine;
- Banco de Dados;
- Fluxos Conversacionais;
- Regras de Negócio;
- Requisitos Funcionais.

Todos esses componentes deverão considerar o Perfil Financeiro como a principal fonte de contexto do sistema.