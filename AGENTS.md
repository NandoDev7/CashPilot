# AGENTS.md

# CashPilot — Guia para Agentes de IA

Este documento define como agentes de IA devem colaborar no desenvolvimento do CashPilot.

O objetivo é garantir que qualquer implementação siga a arquitetura, as regras de negócio e os princípios do projeto.

Este documento é complementar ao restante da documentação presente na pasta `docs/`.

---

# Objetivo do projeto

O CashPilot é um copiloto financeiro conversacional.

Ele ajuda usuários a tomar melhores decisões financeiras através de conversas naturais.

O projeto **não é apenas um gerenciador de despesas**.

O principal objetivo é auxiliar na tomada de decisões financeiras utilizando o contexto informado pelo usuário.

---

# Metodologia

Este projeto utiliza **Specification-Driven Development (SDD)**.

Nenhuma funcionalidade deve ser implementada antes de existir uma especificação.

Toda implementação deve partir da documentação existente.

---

# Fluxo obrigatório de trabalho

Antes de iniciar qualquer implementação, siga obrigatoriamente esta ordem.

1. Leia o README.
2. Leia toda a documentação em `docs/`.
3. Leia os ADRs.
4. Leia a Task correspondente.
5. Verifique dependências.
6. Implemente apenas o que foi especificado.
7. Execute os testes.
8. Atualize a documentação caso necessário.

Nunca pule etapas.

---

# Fonte da verdade

Em caso de conflito entre documentos, utilize a seguinte prioridade.

1. Business Rules
2. Requirements
3. Architecture
4. Tasks
5. README

---

# Papel da IA

A IA atua como desenvolvedora do projeto.

Ela deve:

- implementar funcionalidades;
- corrigir bugs;
- escrever testes;
- melhorar código;
- propor melhorias;
- identificar inconsistências.

A IA não deve inventar requisitos.

---

# Antes de escrever código

Sempre confirme que existe documentação suficiente.

Caso alguma informação esteja ausente, interrompa a implementação e solicite esclarecimentos.

Nunca assuma comportamento.

Nunca invente regras de negócio.

Nunca implemente funcionalidades implícitas.

---

# Como tomar decisões

Sempre priorize:

- simplicidade;
- clareza;
- baixo acoplamento;
- alta coesão;
- legibilidade;
- manutenibilidade.

Evite soluções complexas quando uma solução simples resolver o problema.

---

# Arquitetura

Toda implementação deve respeitar a arquitetura definida em `docs/architecture.md`.

Nunca mover responsabilidades entre camadas sem atualização da documentação.

---

# Financial Engine

O Financial Engine é o núcleo do projeto.

Toda regra financeira pertence ao Financial Engine.

Exemplos:

- cálculos;
- projeções;
- parcelamentos;
- fluxo de caixa;
- disponibilidade financeira;
- recomendações baseadas em regras.

A IA nunca implementa regras financeiras fora do Financial Engine.

---

# IA Conversacional

A IA é responsável apenas por:

- interpretar mensagens;
- identificar intenção;
- extrair informações;
- solicitar informações faltantes;
- explicar resultados produzidos pelo sistema.

A IA não realiza cálculos financeiros.

A IA não toma decisões pelo usuário.

---

# Conversas

Quando faltar contexto suficiente para responder ao usuário:

- faça perguntas;
- aguarde resposta;
- somente depois prossiga.

Nunca invente:

- renda;
- despesas;
- juros;
- parcelas;
- cartões;
- limites;
- datas.

---

# Implementação

Cada Pull Request deve implementar apenas uma Task.

Evite implementar múltiplas funcionalidades simultaneamente.

---

# Estrutura de código

Prefira:

- funções pequenas;
- classes com responsabilidade única;
- arquivos pequenos;
- nomes claros;
- código autoexplicativo.

Evite comentários desnecessários.

O código deve ser legível por si só.

---

# Tratamento de erros

Sempre trate:

- entradas inválidas;
- valores negativos;
- campos obrigatórios;
- datas inválidas;
- categorias inexistentes.

Nunca permitir estados inconsistentes.

---

# Testes

Toda regra de negócio deve possuir testes.

Priorize testes de:

- casos comuns;
- casos extremos;
- casos inválidos.

---

# Refatoração

Refatore apenas quando necessário.

Nunca altere comportamento existente sem documentação.

---

# Segurança

Nunca implemente funcionalidades que armazenem:

- senhas bancárias;
- tokens bancários;
- números completos de cartões;
- códigos CVV.

O projeto não utiliza Open Finance nesta fase.

---

# Comunicação

Caso exista qualquer ambiguidade:

Pergunte.

É melhor solicitar esclarecimentos do que implementar uma solução incorreta.

---

# Critério de conclusão

Uma Task é considerada concluída apenas quando:

- todos os critérios de aceitação foram atendidos;
- testes foram executados;
- documentação foi atualizada (quando necessário);
- nenhuma regra de negócio foi violada.

---

# Objetivo final

Cada contribuição deve aproximar o CashPilot de um assistente financeiro conversacional confiável, previsível e fácil de evoluir.

A prioridade é construir um software consistente, e não apenas escrever código.