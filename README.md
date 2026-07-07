# 💰 CashPilot

> Um copiloto financeiro conversacional que ajuda pessoas a tomar melhores decisões financeiras através de conversas naturais.

## 📖 Sobre o projeto

O CashPilot é um assistente financeiro baseado em IA cujo objetivo não é apenas registrar receitas e despesas, mas auxiliar o usuário na tomada de decisões financeiras.

Diferente dos aplicativos tradicionais de controle financeiro, o CashPilot atua como um copiloto: ele conversa com o usuário, entende seu contexto financeiro, faz perguntas quando necessário e utiliza essas informações para fornecer análises e recomendações fundamentadas.

O foco do projeto não é responder apenas perguntas sobre o passado, como:

- Quanto eu gastei este mês?
- Qual é meu saldo atual?

Mas principalmente perguntas sobre o futuro, como:

- Posso comprar esse notebook?
- Vale mais a pena parcelar ou pagar à vista?
- Como essa compra afetará meu orçamento nos próximos meses?
- Quanto ainda posso gastar este mês?
- Estou assumindo mais compromissos do que consigo pagar?

---

# 🎯 Objetivo

O objetivo do CashPilot é permitir que qualquer pessoa converse naturalmente sobre sua vida financeira sem precisar aprender a utilizar planilhas ou sistemas complexos.

O usuário fornece apenas as informações que desejar compartilhar, e o sistema constrói gradualmente um contexto financeiro capaz de responder perguntas cada vez mais inteligentes.

---

# 💡 Filosofia

O CashPilot segue alguns princípios fundamentais:

- A IA nunca inventa informações.
- A IA nunca assume dados que o usuário não informou.
- Sempre que faltar contexto, a IA faz perguntas.
- Toda recomendação deve ser justificável.
- Todos os cálculos financeiros pertencem ao Financial Engine.
- A IA interpreta e explica; ela não realiza regras de negócio.

---

# 🚫 O que o CashPilot NÃO faz

Nesta primeira versão, o projeto **não pretende**:

- acessar contas bancárias;
- utilizar Open Finance;
- armazenar senhas bancárias;
- acessar cartões de crédito automaticamente;
- substituir consultores financeiros;
- tomar decisões pelo usuário.

Toda análise será baseada exclusivamente nas informações fornecidas durante as conversas.

---

# 🧠 Como funciona

De forma simplificada:

```
Usuário
      │
      ▼
Conversa
      │
      ▼
IA interpreta a intenção
      │
      ▼
Financial Engine
      │
      ▼
Banco de Dados
      │
      ▼
IA gera uma resposta
```

A IA atua como intérprete da conversa.

O Financial Engine é responsável por toda a lógica financeira do sistema.

---

# ✨ Funcionalidades previstas

## MVP

- Cadastro de receitas
- Cadastro de despesas
- Cadastro de cartões
- Compras parceladas
- Fluxo de caixa futuro
- Simulações financeiras
- Recomendações contextualizadas
- Conversação natural

## Futuras versões

- Integração com WhatsApp
- Memória financeira de longo prazo
- Metas financeiras
- Reserva de emergência
- Investimentos
- Open Finance
- Dashboard Web
- Aplicativo Mobile

---

# 🏗 Arquitetura

```
WhatsApp / Web

        │

Conversation Controller

        │

Conversation Manager

        │

AI Interpreter

        │

Financial Engine

        │

Repositories

        │

Database
```

Cada componente possui responsabilidades bem definidas.

Mais detalhes estão disponíveis na pasta `docs/`.

---

# 🛠 Stack

## Backend

- Node.js
- TypeScript
- Express

## Banco de Dados

- SQLite
- Prisma ORM

## IA

- Ollama
- Qwen

## Mensageria

- Baileys

## Testes

- Vitest

---

# 📚 Documentação

Toda a documentação do projeto encontra-se na pasta `docs/`.

Ela contém:

- visão do produto;
- requisitos;
- regras de negócio;
- arquitetura;
- modelo de domínio;
- fluxos do usuário;
- padrões de conversação;
- API;
- roadmap;
- tarefas;
- decisões arquiteturais (ADR).

---

# 🧩 Desenvolvimento

O CashPilot utiliza **Specification-Driven Development (SDD)**.

Isso significa que:

- nenhuma funcionalidade deve ser implementada antes de existir uma especificação;
- toda implementação deve possuir critérios de aceitação;
- regras de negócio devem estar documentadas;
- novas funcionalidades devem nascer como uma Task antes de serem codificadas.

---

# 🤖 Desenvolvimento com IA

Este projeto foi estruturado para ser desenvolvido em conjunto com agentes de IA.

Antes de implementar qualquer funcionalidade, o agente deve:

1. Ler toda a documentação.
2. Entender as regras de negócio.
3. Verificar os ADRs.
4. Ler a Task correspondente.
5. Implementar somente o que foi especificado.

Caso exista alguma ambiguidade, o agente deve solicitar esclarecimentos antes de modificar qualquer código.

---

# 📍 Status

Atualmente o projeto encontra-se na fase de especificação.

A implementação terá início após a conclusão da documentação do domínio e das regras de negócio.

---

# 📄 Licença

MIT License.