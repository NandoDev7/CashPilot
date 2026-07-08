# Glossário

## Objetivo

Este documento define a linguagem oficial utilizada no projeto CashPilot.

Todos os documentos, implementações e agentes de IA devem utilizar os termos definidos aqui para evitar ambiguidades e manter consistência entre produto, domínio e código.

Caso um novo conceito seja introduzido no projeto, ele deve ser adicionado a este glossário antes de ser utilizado em outras documentações.

---

# Produto

## CashPilot

Assistente de consultoria financeira conversacional que auxilia usuários na tomada de decisões financeiras através de conversas naturais.

---

## Usuário

Pessoa que utiliza o CashPilot para registrar informações financeiras, tirar dúvidas e receber recomendações.

---

# Conversação

## Sessão de Consultoria

Uma Sessão de Consultoria representa um ciclo completo de interação entre o usuário e o CashPilot com o objetivo de responder uma dúvida ou auxiliar em uma decisão financeira.

Uma sessão pode conter várias mensagens.

Ela começa quando o usuário apresenta um objetivo e termina quando o sistema entrega uma resposta suficientemente fundamentada.

---

## Objetivo

Intenção principal do usuário durante uma Sessão de Consultoria.

Exemplos:

- Registrar uma despesa.
- Simular uma compra.
- Descobrir quanto pode gastar.
- Consultar o fluxo de caixa.
- Comparar formas de pagamento.

Cada sessão possui apenas um objetivo principal.

---

## Contexto Financeiro

Conjunto de informações conhecidas pelo sistema sobre a situação financeira do usuário.

O contexto é utilizado para responder perguntas e realizar análises.

Ele é construído progressivamente ao longo das conversas.

---

## Informação Ausente

Qualquer dado necessário para realizar uma análise que ainda não tenha sido informado pelo usuário.

Quando existir informação ausente, o sistema deve solicitar esse dado antes de produzir uma recomendação.

---

# Perfil Financeiro

## Perfil Financeiro

Representação estruturada da realidade financeira conhecida do usuário.

É composto pelas informações fornecidas durante as conversas.

O Perfil Financeiro pode incluir:

- receitas;
- despesas;
- cartões;
- parcelamentos;
- compromissos;
- metas;
- contas.

O Perfil Financeiro nunca deve conter informações presumidas.

---

# Informações Financeiras

## Receita

Qualquer entrada de dinheiro pertencente ao usuário.

Exemplos:

- salário;
- freelancer;
- comissão;
- aluguel recebido.

---

## Despesa

Qualquer saída de dinheiro realizada pelo usuário.

Pode ser fixa ou variável.

---

## Despesa Fixa

Despesa recorrente cujo valor normalmente permanece constante.

Exemplos:

- aluguel;
- internet;
- academia.

---

## Despesa Variável

Despesa cujo valor pode variar ao longo do tempo.

Exemplos:

- alimentação;
- lazer;
- transporte.

---

## Compromisso Financeiro

Obrigação financeira que produzirá pagamentos futuros.

Exemplos:

- financiamento;
- parcelamentos;
- assinaturas;
- empréstimos.

Nem toda despesa gera um compromisso financeiro.

---

## Compra Parcelada

Compra cujo pagamento ocorrerá em múltiplas parcelas.

Cada parcela representa um compromisso futuro.

---

## Parcela

Pagamento individual pertencente a uma Compra Parcelada.

---

## Cartão de Crédito

Instrumento financeiro utilizado para realizar compras com pagamento posterior.

O sistema não armazena informações sensíveis do cartão.

---

## Limite Disponível

Valor restante que ainda pode ser utilizado em um cartão de crédito.

---

# Planejamento Financeiro

## Fluxo de Caixa

Projeção das entradas e saídas financeiras ao longo do tempo.

---

## Disponibilidade Financeira

Valor estimado que permanece disponível após considerar todos os compromissos conhecidos.

---

## Simulação

Processo utilizado para estimar o impacto financeiro de uma decisão antes que ela seja tomada.

Uma simulação não altera os dados reais do usuário.

---

## Cenário

Resultado hipotético produzido durante uma simulação.

Um usuário pode comparar diferentes cenários antes de tomar uma decisão.

---

## Recomendação

Resposta produzida pelo sistema após analisar o contexto financeiro conhecido.

Toda recomendação deve ser explicável.

---

# Inteligência Artificial

## AI Interpreter

Componente responsável por compreender mensagens em linguagem natural.

Suas responsabilidades incluem:

- identificar intenções;
- extrair informações;
- detectar dados ausentes;
- estruturar informações para o sistema.

O AI Interpreter não realiza cálculos financeiros.

---

## Financial Engine

Componente responsável por toda a lógica financeira do CashPilot.

É responsável por:

- cálculos;
- projeções;
- simulações;
- fluxo de caixa;
- análise de comprometimento financeiro;
- geração dos resultados utilizados pela IA.

---

## Memória Financeira

Conjunto de informações persistidas sobre o usuário e utilizadas para enriquecer futuras Sessões de Consultoria.

A Memória Financeira é composta apenas por informações fornecidas explicitamente pelo usuário.

O sistema nunca deve criar informações automaticamente.

---

# Desenvolvimento

## Specification-Driven Development (SDD)

Metodologia adotada neste projeto.

Toda implementação deve ser precedida por especificação.

Nenhuma funcionalidade deve ser implementada sem documentação correspondente.

---

## Task

Documento que descreve uma unidade de trabalho implementável.

Cada Task representa uma única entrega funcional.

---

## ADR (Architecture Decision Record)

Documento responsável por registrar decisões arquiteturais importantes do projeto.

Cada ADR explica:

- a decisão tomada;
- o motivo da decisão;
- as consequências dessa decisão.

---

# Princípios de Terminologia

Sempre utilizar os termos definidos neste documento.

Evitar sinônimos quando existir um termo oficial.

Exemplos:

✔ Sessão de Consultoria

✘ Conversa

---

✔ Contexto Financeiro

✘ Histórico Financeiro

---

✔ Compromisso Financeiro

✘ Dívida

(uma dívida é apenas um tipo de compromisso)

---

✔ Disponibilidade Financeira

✘ Saldo Livre

---

✔ Simulação

✘ Teste de Compra

---

Sempre que um novo conceito importante surgir durante a evolução do projeto, este documento deverá ser atualizado antes das demais documentações.