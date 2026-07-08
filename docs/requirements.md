# Requisitos do Sistema

## Objetivo

Este documento define os requisitos funcionais e não funcionais do CashPilot.

Seu objetivo é estabelecer, de forma clara e verificável, o comportamento esperado do sistema antes de qualquer implementação.

Todos os requisitos descritos neste documento devem ser considerados como a fonte oficial para o desenvolvimento do produto.

---

# Requisitos Funcionais

## RF-001 — Gerenciamento do Perfil Financeiro

### Descrição

O sistema deve manter um Perfil Financeiro persistente para cada usuário.

### Critérios de Aceitação

- O Perfil Financeiro deve existir para todos os usuários cadastrados.
- O Perfil Financeiro deve ser atualizado ao longo das conversas.
- Nenhuma informação pode ser criada automaticamente sem confirmação do usuário.

---

## RF-002 — Registro de Receitas

### Descrição

O sistema deve permitir registrar receitas informadas pelo usuário.

### Critérios de Aceitação

- Deve ser possível registrar uma ou mais fontes de renda.
- O valor deve ser positivo.
- O usuário poderá atualizar uma receita existente.
- O sistema deverá armazenar a data do registro.

---

## RF-003 — Registro de Despesas

### Descrição

O sistema deve permitir registrar despesas.

### Critérios de Aceitação

- Deve ser possível registrar despesas fixas.
- Deve ser possível registrar despesas variáveis.
- O usuário poderá editar ou remover despesas.
- O sistema deverá registrar a data da despesa.

---

## RF-004 — Cadastro de Cartões de Crédito

### Descrição

O sistema deve permitir que o usuário registre cartões utilizados em sua vida financeira.

### Critérios de Aceitação

- O usuário poderá cadastrar múltiplos cartões.
- Cada cartão poderá possuir limite informado pelo usuário.
- O sistema nunca armazenará número completo do cartão.
- O sistema nunca armazenará CVV.

---

## RF-005 — Registro de Compras Parceladas

### Descrição

O sistema deve permitir registrar compras parceladas.

### Critérios de Aceitação

- Deve ser possível informar:
    - valor total;
    - quantidade de parcelas;
    - cartão utilizado;
    - taxa de juros (quando existir).
- Cada parcela deverá gerar um compromisso financeiro futuro.
- O sistema deverá controlar parcelas restantes.

---

## RF-006 — Registro de Compromissos Financeiros

### Descrição

O sistema deve registrar obrigações financeiras futuras.

### Exemplos

- empréstimos;
- financiamentos;
- assinaturas;
- mensalidades;
- parcelamentos.

### Critérios de Aceitação

- Deve existir data prevista.
- Deve existir valor.
- Deve ser possível remover compromissos encerrados.

---

## RF-007 — Atualização do Perfil Financeiro

### Descrição

O sistema deverá atualizar o Perfil Financeiro sempre que novas informações forem confirmadas pelo usuário.

### Critérios de Aceitação

- Alterações devem substituir informações desatualizadas.
- Nenhuma alteração poderá ocorrer sem confirmação.

---

## RF-008 — Compreensão de Linguagem Natural

### Descrição

O sistema deve compreender mensagens escritas em linguagem natural.

### Exemplos

- "Recebi meu salário."
- "Paguei o aluguel."
- "Comprei uma TV em 12 vezes."

### Critérios de Aceitação

- O sistema deve identificar a intenção principal.
- O sistema deve extrair informações relevantes.
- O sistema deve identificar informações ausentes.

---

## RF-009 — Solicitação de Informações

### Descrição

Quando não houver contexto suficiente para responder uma solicitação, o sistema deverá solicitar novas informações.

### Critérios de Aceitação

- Nunca presumir valores.
- Nunca inventar informações.
- Fazer apenas perguntas necessárias.

---

## RF-010 — Simulações Financeiras

### Descrição

O sistema deve permitir realizar simulações sem alterar os dados reais do usuário.

### Exemplos

- comprar um celular;
- financiar um veículo;
- contratar um empréstimo.

### Critérios de Aceitação

- Nenhuma simulação altera o Perfil Financeiro.
- Deve ser possível comparar diferentes cenários.

---

## RF-011 — Projeção de Fluxo de Caixa

### Descrição

O sistema deverá calcular o impacto financeiro futuro considerando todas as informações conhecidas.

### Critérios de Aceitação

A projeção deverá considerar:

- receitas;
- despesas;
- parcelamentos;
- compromissos financeiros.

---

## RF-012 — Recomendações Financeiras

### Descrição

O sistema deverá gerar recomendações baseadas no Perfil Financeiro.

### Critérios de Aceitação

Toda recomendação deve:

- possuir justificativa;
- utilizar apenas informações conhecidas;
- informar quando houver dados insuficientes.

---

## RF-013 — Memória Conversacional

### Descrição

O sistema deverá utilizar informações previamente registradas durante novas Sessões de Consultoria.

### Critérios de Aceitação

- Evitar perguntas repetidas.
- Utilizar contexto previamente conhecido.
- Atualizar informações somente após confirmação.

---

## RF-014 — Consulta ao Perfil Financeiro

### Descrição

O usuário poderá solicitar um resumo do seu Perfil Financeiro.

### Critérios de Aceitação

O sistema deverá apresentar, quando disponível:

- receitas;
- despesas;
- cartões;
- compromissos;
- parcelamentos.

---

# Requisitos Não Funcionais

## RNF-001 — Arquitetura

O sistema deverá manter separação entre:

- Conversação;
- Interpretação;
- Regras de negócio;
- Persistência.

---

## RNF-002 — Escalabilidade

A arquitetura deverá permitir a adição de novos canais de comunicação sem alterações significativas nas regras de negócio.

---

## RNF-003 — Manutenibilidade

O código deverá possuir responsabilidades bem definidas e baixo acoplamento.

---

## RNF-004 — Testabilidade

Toda regra de negócio deverá ser testável independentemente da IA.

---

## RNF-005 — Persistência

Os dados financeiros deverão permanecer disponíveis entre diferentes Sessões de Consultoria.

---

## RNF-006 — Segurança

O sistema nunca deverá armazenar:

- senhas bancárias;
- tokens bancários;
- CVV;
- número completo de cartões.

---

## RNF-007 — Explicabilidade

Toda recomendação produzida pelo sistema deverá ser explicável ao usuário.

---

## RNF-008 — Confiabilidade

O sistema deverá produzir resultados consistentes para entradas equivalentes.

---

# Restrições

## R-001

O projeto não utilizará Open Finance no MVP.

---

## R-002

Toda informação financeira deverá ser fornecida pelo usuário.

---

## R-003

A IA nunca executará regras financeiras.

Toda regra financeira pertence ao Financial Engine.

---

## R-004

A IA nunca deverá presumir informações ausentes.

---

## Premissas

- O usuário é a única fonte confiável das informações financeiras.
- O Perfil Financeiro representa o contexto conhecido pelo sistema.
- Conversas sucessivas complementam o Perfil Financeiro.
- Toda decisão financeira permanece sob responsabilidade do usuário.

---

# Critérios Gerais de Aceitação

Uma funcionalidade somente poderá ser considerada concluída quando:

- cumprir todos os requisitos funcionais relacionados;
- respeitar os requisitos não funcionais;
- obedecer às regras de negócio;
- possuir testes quando aplicável;
- não violar nenhum ADR do projeto.