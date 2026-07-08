# Arquitetura

## Objetivo

Este documento descreve a arquitetura de alto nível do CashPilot.

Seu objetivo é definir os principais componentes do sistema, suas responsabilidades e a forma como se comunicam.

A arquitetura deve priorizar simplicidade, baixo acoplamento e alta coesão.

---

# Visão Geral

O CashPilot é composto por componentes independentes, cada um com responsabilidades bem definidas.

```
                Usuário
                    │
                    ▼
          Canal de Comunicação
                    │
                    ▼
             AI Interpreter
                    │
                    ▼
           Application Layer
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
 Financial Engine        Perfil Financeiro
        │                       │
        └───────────┬───────────┘
                    ▼
             Camada de Dados
                    │
                    ▼
                Banco de Dados
```

---

# Componentes

## Canal de Comunicação

Responsável por receber e enviar mensagens.

Exemplos:

- WhatsApp
- Aplicativo Mobile
- Aplicação Web
- API

Este componente não contém regras de negócio.

Sua única responsabilidade é transportar mensagens.

---

## AI Interpreter

Responsável por compreender mensagens escritas em linguagem natural.

Suas responsabilidades incluem:

- identificar intenção;
- extrair informações;
- identificar informações ausentes;
- estruturar os dados para o restante do sistema.

O AI Interpreter nunca realiza cálculos financeiros.

---

## Application Layer

Responsável por orquestrar o fluxo da aplicação.

Suas responsabilidades incluem:

- coordenar componentes;
- validar chamadas;
- controlar o fluxo das Sessões de Consultoria;
- encaminhar solicitações ao Financial Engine;
- persistir alterações no Perfil Financeiro.

A Application Layer não contém regras financeiras.

---

## Financial Engine

É o núcleo do sistema.

Todas as regras financeiras pertencem exclusivamente a este componente.

Exemplos:

- cálculos;
- projeções;
- simulações;
- análise de comprometimento financeiro;
- fluxo de caixa;
- geração de recomendações.

O Financial Engine nunca interpreta mensagens.

---

## Perfil Financeiro

Representa o contexto financeiro persistente do usuário.

É utilizado como fonte de informações para todas as análises.

Pode conter:

- receitas;
- despesas;
- cartões;
- compras parceladas;
- compromissos financeiros;
- metas;
- preferências relevantes.

O Perfil Financeiro nunca contém informações presumidas.

---

## Camada de Dados

Responsável por persistir informações.

Suas responsabilidades incluem:

- salvar dados;
- consultar dados;
- atualizar registros;
- remover registros.

Nenhuma regra de negócio deve existir nesta camada.

---

# Fluxo de Processamento

Toda solicitação deve seguir a sequência abaixo:

1. O usuário envia uma mensagem.
2. O Canal de Comunicação recebe a mensagem.
3. O AI Interpreter identifica a intenção.
4. A Application Layer organiza a solicitação.
5. O Perfil Financeiro é consultado.
6. O Financial Engine realiza a análise.
7. Caso necessário, o Perfil Financeiro é atualizado.
8. A resposta é enviada ao usuário.

---

# Princípios Arquiteturais

## Separação de Responsabilidades

Cada componente possui uma única responsabilidade principal.

---

## Baixo Acoplamento

Os componentes devem depender de contratos claros.

Mudanças internas em um componente não devem impactar os demais.

---

## Alta Coesão

Cada componente deve concentrar responsabilidades relacionadas ao seu domínio.

---

## Independência da IA

O sistema não deve depender de um modelo específico de IA.

Qualquer modelo capaz de interpretar linguagem natural poderá substituir o componente AI Interpreter.

---

## Independência do Canal

A lógica de negócio não pode depender do canal utilizado.

Adicionar novos canais não deve exigir alterações no Financial Engine.

---

## Independência da Persistência

A lógica do sistema não deve depender de um banco de dados específico.

A troca da tecnologia de persistência não deve alterar as regras de negócio.

---

# Comunicação entre Componentes

## Permitido

Canal de Comunicação → AI Interpreter

AI Interpreter → Application Layer

Application Layer → Financial Engine

Application Layer → Perfil Financeiro

Application Layer → Camada de Dados

Financial Engine → Application Layer

Perfil Financeiro → Application Layer

---

## Não Permitido

AI Interpreter → Banco de Dados

AI Interpreter → Financial Engine

Canal de Comunicação → Financial Engine

Banco de Dados → AI Interpreter

Financial Engine → Banco de Dados

---

# Tratamento de Erros

Cada componente é responsável por tratar seus próprios erros.

Sempre que possível, erros internos devem ser convertidos em mensagens compreensíveis para o usuário.

Mensagens técnicas nunca devem ser expostas diretamente.

---

# Escalabilidade

A arquitetura deve permitir:

- múltiplos canais de comunicação;
- múltiplos modelos de IA;
- novos módulos financeiros;
- crescimento do domínio sem grandes refatorações.

---

# Considerações Finais

A arquitetura do CashPilot foi projetada para manter uma separação clara entre interpretação, orquestração, regras de negócio e persistência.

Essa organização facilita testes, manutenção, evolução do produto e substituição de tecnologias sem impacto significativo nas regras do domínio.