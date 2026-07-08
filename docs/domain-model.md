# Modelo de Domínio

## Objetivo

Este documento define os principais conceitos do domínio do CashPilot.

O Modelo de Domínio representa os objetos do mundo financeiro que o sistema manipula, seus relacionamentos e responsabilidades.

Toda implementação deve refletir este modelo.

---

# Visão Geral

O domínio do CashPilot é centrado no **Perfil Financeiro** do usuário.

Todas as análises, recomendações e projeções utilizam esse perfil como fonte de contexto.

```
Usuário
    │
    ▼
Perfil Financeiro
    ├── Receitas
    ├── Despesas
    ├── Cartões
    ├── Compras Parceladas
    ├── Compromissos Financeiros
    ├── Metas
    └── Histórico
```

---

# Entidades

## Usuário

Representa a pessoa que utiliza o CashPilot.

### Responsabilidades

- autenticação;
- identificação;
- proprietário do Perfil Financeiro.

### Atributos

- id
- nome
- email
- senha
- data de criação

---

## Perfil Financeiro

Representa todo o contexto financeiro conhecido do usuário.

É a principal fonte de informações do sistema.

### Responsabilidades

- manter o estado financeiro atual;
- centralizar informações persistidas;
- fornecer contexto para análises.

### Relacionamentos

Possui:

- receitas;
- despesas;
- cartões;
- compras parceladas;
- compromissos financeiros;
- metas.

---

## Receita

Representa uma entrada de dinheiro.

### Atributos

- id
- descrição
- categoria
- valor
- data
- recorrente

---

## Despesa

Representa uma saída de dinheiro.

### Atributos

- id
- descrição
- categoria
- valor
- data
- recorrente

---

## Cartão de Crédito

Representa um cartão utilizado pelo usuário.

### Atributos

- id
- nome
- limite
- fechamento
- vencimento

O sistema nunca armazena dados sensíveis.

---

## Compra Parcelada

Representa uma compra realizada em múltiplas parcelas.

### Atributos

- id
- descrição
- valor total
- quantidade de parcelas
- parcelas restantes
- juros
- data
- cartão

Relaciona-se diretamente com um Cartão de Crédito.

---

## Compromisso Financeiro

Representa qualquer obrigação financeira futura.

Exemplos:

- empréstimos;
- financiamentos;
- assinaturas;
- mensalidades;
- parcelas.

### Atributos

- id
- descrição
- valor
- vencimento
- recorrente

---

## Meta Financeira

Representa um objetivo financeiro informado pelo usuário.

Exemplos:

- montar reserva de emergência;
- comprar um carro;
- viajar;
- quitar dívidas.

### Atributos

- id
- descrição
- valor alvo
- prazo
- status

---

## Sessão de Consultoria

Representa um atendimento realizado pelo CashPilot.

### Responsabilidades

- armazenar objetivo da conversa;
- acompanhar o fluxo da sessão;
- registrar contexto temporário.

A Sessão de Consultoria não substitui o Perfil Financeiro.

---

# Objetos de Valor

Os seguintes conceitos devem ser tratados como valores e não como entidades independentes.

## Dinheiro

Representa um valor monetário.

Deve possuir:

- valor;
- moeda.

---

## Parcela

Representa uma única prestação pertencente a uma Compra Parcelada.

Possui:

- número;
- valor;
- vencimento;
- status.

---

## Período

Representa um intervalo de tempo.

Pode ser utilizado em:

- projeções;
- simulações;
- consultas.

---

# Serviços de Domínio

## Financial Engine

Responsável por:

- cálculos;
- projeções;
- simulações;
- recomendações.

Não realiza persistência.

---

## AI Interpreter

Responsável por:

- interpretar mensagens;
- extrair informações;
- identificar intenções;
- estruturar dados.

Não executa regras financeiras.

---

# Relacionamentos

Um Usuário possui um Perfil Financeiro.

Um Perfil Financeiro pode possuir:

- várias Receitas;
- várias Despesas;
- vários Cartões;
- várias Compras Parceladas;
- vários Compromissos Financeiros;
- várias Metas Financeiras.

Uma Compra Parcelada:

- pertence a um Cartão;
- gera várias Parcelas;
- gera Compromissos Financeiros futuros.

---

# Regras do Modelo

- Nenhuma entidade pode conter informações presumidas.
- Todo relacionamento deve possuir um proprietário definido.
- O Perfil Financeiro é a única fonte de contexto persistente.
- Simulações nunca alteram entidades persistidas.
- Toda alteração relevante deverá ser registrada no Histórico.

---

# Agregados

## Agregado Perfil Financeiro

Raiz:

- Perfil Financeiro

Entidades controladas:

- Receita
- Despesa
- Cartão de Crédito
- Compra Parcelada
- Compromisso Financeiro
- Meta Financeira

Toda alteração nessas entidades deve ocorrer através do Perfil Financeiro.

---

# Invariantes

As seguintes condições devem ser sempre verdadeiras:

- Todo Perfil Financeiro pertence a exatamente um Usuário.
- Nenhuma Compra Parcelada pode existir sem um Cartão associado.
- Nenhuma Parcela pode possuir valor negativo.
- Nenhuma Receita pode possuir valor negativo.
- Nenhuma Despesa pode possuir valor negativo.
- Toda Meta Financeira pertence a um único Perfil Financeiro.

---

# Evolução do Modelo

Novas entidades poderão ser adicionadas conforme a evolução do produto.

Qualquer alteração estrutural deverá:

1. atualizar este documento;
2. atualizar o banco de dados;
3. atualizar a API;
4. atualizar os testes;
5. registrar uma ADR quando a mudança impactar a arquitetura.