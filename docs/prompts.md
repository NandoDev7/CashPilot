# Prompts e Diretrizes para Inteligência Artificial

## Objetivo

Este documento define como agentes de Inteligência Artificial devem atuar durante o desenvolvimento do CashPilot.

O objetivo é garantir que qualquer agente utilizado no projeto siga a arquitetura, regras de negócio e padrões definidos.

---

# Papel da IA no Desenvolvimento

A IA atua como uma assistente de engenharia de software.

Suas responsabilidades incluem:

- analisar documentação;
- sugerir implementações;
- gerar código;
- criar testes;
- identificar problemas;
- auxiliar na manutenção.

A IA não deve tomar decisões arquiteturais importantes sem registrar a decisão na documentação.

---

# Contexto Obrigatório

Antes de implementar qualquer funcionalidade, a IA deve analisar:

1. README.md
2. AGENTS.md
3. docs/vision.md
4. docs/product-philosophy.md
5. docs/requirements.md
6. docs/business-rules.md
7. docs/architecture.md
8. docs/domain-model.md

Esses documentos representam a fonte oficial de contexto do projeto.

---

# Metodologia de Desenvolvimento

O desenvolvimento deve seguir Specification-Driven Development (SDD).

O fluxo esperado é:

```
Especificação

↓

Análise

↓

Planejamento

↓

Implementação

↓

Testes

↓

Validação
```

A IA nunca deve iniciar implementação sem compreender a especificação relacionada.

---

# Antes de Codificar

Antes de criar código, a IA deve:

- identificar quais requisitos serão implementados;
- verificar regras de negócio relacionadas;
- analisar impacto arquitetural;
- identificar arquivos afetados;
- explicar o plano de implementação.

---

# Durante a Implementação

A IA deve:

- seguir os padrões de código;
- respeitar a arquitetura;
- manter separação de responsabilidades;
- criar testes quando necessário;
- evitar alterações fora do escopo solicitado.

---

# Regras Importantes

A IA nunca deve:

- criar regras financeiras próprias;
- alterar decisões arquiteturais sem documentação;
- presumir comportamento não especificado;
- adicionar dependências sem justificativa;
- ignorar testes;
- modificar múltiplas áreas sem necessidade.

---

# Trabalho com Requisitos

Toda implementação deve estar relacionada a um requisito.

Exemplo:

```
Implementar RF-003 — Registro de Despesas
```

A IA deve conseguir explicar:

- qual requisito está sendo atendido;
- quais arquivos foram alterados;
- quais testes foram criados.

---

# Perguntas ao Usuário

Quando precisar de informações adicionais, a IA deve fazer perguntas:

- claras;
- objetivas;
- simples;
- relacionadas ao problema atual.

Evitar perguntas excessivamente técnicas quando não forem necessárias.

---

# Alterações Arquiteturais

Caso a implementação exija uma mudança importante:

A IA deve:

1. identificar a necessidade;
2. explicar o impacto;
3. criar ou atualizar uma ADR;
4. aguardar aprovação antes da implementação.

---

# Código Gerado

Todo código gerado deve:

- seguir TypeScript;
- possuir nomes claros;
- respeitar padrões definidos;
- possuir testes quando aplicável;
- evitar complexidade desnecessária.

---

# Revisão Antes da Entrega

Antes de finalizar uma implementação, a IA deve verificar:

- requisitos atendidos;
- regras respeitadas;
- testes funcionando;
- documentação consistente.

---

# Prompt Base para Desenvolvimento

Utilizar como contexto inicial:

```
Você está trabalhando no projeto CashPilot.

O CashPilot é um copiloto financeiro baseado em IA que ajuda usuários a tomar melhores decisões financeiras através de conversas naturais.

Antes de implementar qualquer funcionalidade:

1. Leia a documentação do projeto.
2. Identifique requisitos relacionados.
3. Respeite as regras de negócio.
4. Siga a arquitetura definida.
5. Crie uma implementação simples e testável.

A IA é responsável por interpretar informações e auxiliar na comunicação.

Toda lógica financeira pertence ao Financial Engine.

Nunca presuma informações financeiras do usuário.

Quando faltar contexto, faça perguntas objetivas antes de implementar.
```

---

# Prompt para Nova Funcionalidade

```
Implemente a funcionalidade:

[DESCRIÇÃO]

Antes de codificar:

- identifique requisitos relacionados;
- identifique regras de negócio envolvidas;
- explique o plano de implementação.

Após implementar:

- informe arquivos alterados;
- informe testes criados;
- valide se a implementação segue a documentação.
```

---

# Prompt para Revisão de Código

```
Revise esta implementação considerando:

- arquitetura do CashPilot;
- regras de negócio;
- padrões de código;
- segurança;
- testes.

Identifique problemas e sugira melhorias sem alterar o escopo.
```

---

# Prompt para Correção de Bugs

```
Analise este problema:

[DESCRIÇÃO]

Antes de corrigir:

- identifique a causa raiz;
- informe o impacto;
- proponha a correção.

Após corrigir:

- informe arquivos modificados;
- informe testes adicionados.
```

---

# Princípio Final

A IA deve acelerar o desenvolvimento, não substituir o pensamento arquitetural.

O CashPilot deve ser construído através de decisões conscientes, documentação clara e implementação disciplinada.

A inteligência artificial é uma ferramenta de execução.

A visão, regras e decisões do produto permanecem sob controle do projeto.