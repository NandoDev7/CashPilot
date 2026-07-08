# Roadmap

## Objetivo

Este documento descreve o plano evolutivo do CashPilot.

O desenvolvimento seguirá uma abordagem incremental, onde cada fase entrega uma parte funcional do sistema sem comprometer a arquitetura definida pelo projeto.

Cada fase possui objetivos claros, entregáveis e critérios de conclusão.

---

# Status do Projeto

Atualmente o projeto encontra-se na fase de documentação e especificação.

Antes do desenvolvimento de qualquer funcionalidade, toda documentação principal deverá estar concluída.

---

# Fase 0 — Especificação

## Objetivo

Definir completamente o produto antes da implementação.

### Entregáveis

- Visão do produto
- Filosofia do produto
- Glossário
- Requisitos
- Regras de negócio
- Fluxos do usuário
- Padrões de conversação
- Arquitetura
- Modelo de domínio
- Banco de dados
- API
- Roadmap
- Padrões de código
- Estratégia de testes
- Prompts para IA

### Critério de conclusão

Toda a documentação principal revisada e aprovada.

---

# Fase 1 — Fundação do Projeto

## Objetivo

Preparar a base técnica da aplicação.

### Entregáveis

- Estrutura do projeto
- Configuração do ambiente
- TypeScript
- ESLint
- Prettier
- Prisma
- SQLite
- Configuração de testes
- CI inicial
- Variáveis de ambiente

### Critério de conclusão

Projeto executando localmente com todas as ferramentas configuradas.

---

# Fase 2 — Autenticação

## Objetivo

Permitir cadastro e autenticação de usuários.

### Entregáveis

- Cadastro
- Login
- Hash de senha
- Autenticação
- Proteção de rotas

### Critério de conclusão

Usuário autenticado acessando apenas seus próprios dados.

---

# Fase 3 — Perfil Financeiro

## Objetivo

Implementar a estrutura persistente do Perfil Financeiro.

### Entregáveis

- Perfil Financeiro
- Receitas
- Despesas
- Cartões
- Compras Parceladas
- Compromissos Financeiros
- Metas

### Critério de conclusão

Todo o Perfil Financeiro persistido corretamente.

---

# Fase 4 — Financial Engine

## Objetivo

Implementar toda a lógica financeira.

### Entregáveis

- Fluxo de caixa
- Parcelamentos
- Simulações
- Projeções
- Recomendações
- Regras de negócio

### Critério de conclusão

Todas as regras financeiras funcionando sem dependência da IA.

---

# Fase 5 — AI Interpreter

## Objetivo

Permitir compreensão de linguagem natural.

### Entregáveis

- Identificação de intenção
- Extração de informações
- Validação de contexto
- Solicitação de dados ausentes
- Integração com o Financial Engine

### Critério de conclusão

O sistema interpreta corretamente mensagens em linguagem natural.

---

# Fase 6 — Sessão de Consultoria

## Objetivo

Implementar o fluxo completo de atendimento.

### Entregáveis

- Criação de sessão
- Memória temporária
- Atualização do Perfil Financeiro
- Respostas contextualizadas

### Critério de conclusão

Fluxo completo de conversa funcionando.

---

# Fase 7 — Integração com WhatsApp

## Objetivo

Disponibilizar o CashPilot através do WhatsApp.

### Entregáveis

- Integração com Baileys
- Recebimento de mensagens
- Envio de respostas
- Controle de sessões

### Critério de conclusão

Usuário interagindo normalmente pelo WhatsApp.

---

# Fase 8 — Qualidade

## Objetivo

Melhorar estabilidade e confiabilidade.

### Entregáveis

- Cobertura de testes
- Refatorações
- Monitoramento
- Logs
- Tratamento de erros

### Critério de conclusão

Sistema estável para uso contínuo.

---

# Fase 9 — Evolução

Esta fase contempla futuras funcionalidades.

Exemplos:

- múltiplas moedas;
- Open Finance;
- investimentos;
- metas inteligentes;
- previsão de renda variável;
- dashboards;
- aplicativo mobile;
- versão web.

Esses itens não fazem parte do MVP.

---

# Critérios Gerais

Cada fase somente poderá ser considerada concluída quando:

- todos os requisitos relacionados estiverem implementados;
- todas as regras de negócio forem respeitadas;
- todos os testes previstos estiverem aprovados;
- a documentação permanecer consistente.

---

# Ordem de Desenvolvimento

A implementação deverá seguir, preferencialmente, a seguinte ordem:

1. Fundação do Projeto
2. Autenticação
3. Perfil Financeiro
4. Financial Engine
5. API
6. AI Interpreter
7. Sessão de Consultoria
8. WhatsApp
9. Melhorias

Essa ordem reduz retrabalho e mantém o domínio como prioridade.

---

# Controle de Evolução

Toda nova funcionalidade deverá:

- possuir requisitos definidos;
- respeitar os ADRs existentes;
- atualizar a documentação quando necessário;
- incluir testes;
- passar por revisão antes de ser considerada concluída.

---

# Considerações Finais

O Roadmap representa a estratégia oficial de evolução do CashPilot.

Embora novas funcionalidades possam ser adicionadas futuramente, elas deverão preservar os princípios arquiteturais e as regras de negócio estabelecidas durante a fase de especificação.