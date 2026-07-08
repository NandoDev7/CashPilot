# Task 002 — Conversation Flow

## Status

Planejada

---

# Objetivo

Implementar a estrutura de conversação do CashPilot.

Esta etapa deve permitir que o sistema conduza interações com usuários através de mensagens naturais, preparando a base para a integração com modelos de Inteligência Artificial.

---

# Contexto

O diferencial do CashPilot é permitir que usuários interajam com seu financeiro através de conversas naturais.

O usuário não deve precisar preencher formulários complexos.

A interação deve ocorrer através de perguntas e respostas até que o sistema possua informações suficientes para executar uma ação.

---

# Escopo

Esta tarefa contempla:

- criação do conceito de Sessão de Consultoria;
- gerenciamento de contexto temporário;
- recebimento de mensagens;
- identificação de intenção;
- solicitação de informações ausentes;
- preparação de dados estruturados.

---

# Fora do Escopo

Esta tarefa não contempla:

- integração com WhatsApp;
- conexão com modelos de IA externos;
- cálculos financeiros;
- recomendações;
- alterações automáticas no Perfil Financeiro.

---

# Requisitos Relacionados

- RF-007 — Sessões de Consultoria.
- RF-008 — Interpretação de mensagens.
- RF-009 — Coleta de informações.

---

# Regras de Negócio Relacionadas

- A IA nunca deve presumir informações financeiras.
- Dados incompletos devem gerar perguntas adicionais.
- Alterações no Perfil Financeiro precisam de confirmação.
- Conversas possuem contexto temporário.
- O contexto temporário não substitui o Perfil Financeiro.

---

# Conceitos Implementados

## Sessão de Consultoria

Representa uma conversa ativa entre usuário e CashPilot.

Responsável por:

- armazenar contexto temporário;
- acompanhar objetivo da conversa;
- controlar fluxo de interação.

---

## Mensagem

Representa uma comunicação dentro de uma sessão.

Pode ser:

- enviada pelo usuário;
- enviada pelo sistema.

---

## Intenção

Representa o objetivo identificado na mensagem.

Exemplos:

- registrar despesa;
- registrar receita;
- simular compra;
- consultar situação financeira.

---

## Dados Extraídos

Representam informações identificadas na conversa.

Exemplo:

Mensagem:

> Comprei um notebook de 3000 reais em 10 vezes.

Dados extraídos:

```
{
    "produto": "notebook",
    "valor": 3000,
    "parcelas": 10
}
```

---

# Fluxo Esperado

```
Usuário envia mensagem

↓

Sistema identifica intenção

↓

Sistema verifica dados necessários

↓

Caso falte informação:

    pergunta ao usuário

Caso possua informação:

    encaminha para processamento

↓

Retorna resposta
```

---

# Exemplos

## Exemplo 1 — Informação completa

Usuário:

> Recebi meu salário de R$4000.

Sistema:

```
Intent:
CREATE_INCOME

Dados:
amount: 4000
```

Resultado:

Registrar receita.

---

## Exemplo 2 — Informação incompleta

Usuário:

> Quero comprar um celular.

Sistema:

Resposta:

> Qual é o valor do celular e como você pretende pagar?

---

## Exemplo 3 — Simulação

Usuário:

> Posso comprar um notebook?

Sistema:

Solicita:

- valor;
- forma de pagamento;
- quantidade de parcelas.

---

# Implementação Esperada

## Componentes

Criar:

- Conversation Service;
- Session Manager;
- Intent Handler;
- Message Handler.

---

## Estrutura

Fluxo esperado:

```
Message

↓

Conversation Service

↓

Intent Handler

↓

Application Layer
```

---

# Critérios de Aceitação

A tarefa será considerada concluída quando:

- uma sessão puder ser criada;
- mensagens puderem ser recebidas;
- contexto puder ser mantido durante a sessão;
- informações faltantes forem identificadas;
- sistema conseguir solicitar dados adicionais.

---

# Testes Necessários

Criar testes para:

- criação de sessão;
- armazenamento de mensagens;
- identificação de intenção;
- solicitação de informações;
- manutenção de contexto.

---

# Dependências

Documentos obrigatórios:

- docs/user-flows.md
- docs/conversation-patterns.md
- docs/architecture.md
- docs/domain-model.md

---

# Resultado Esperado

Ao final desta tarefa, o CashPilot será capaz de conduzir uma conversa estruturada com usuários.

O sistema ainda não possuirá inteligência artificial real, mas estará preparado para receber um componente de interpretação de linguagem natural.

---

# Observações para IA

Ao implementar esta tarefa:

- não integrar modelos de IA ainda;
- não criar regras financeiras;
- não alterar o Perfil Financeiro diretamente;
- manter o contexto da conversa separado dos dados permanentes;
- seguir a arquitetura definida.