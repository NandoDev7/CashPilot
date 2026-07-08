# Banco de Dados

## Objetivo

Este documento define a estrutura lógica de persistência do CashPilot.

O banco de dados é responsável por armazenar o Perfil Financeiro dos usuários e demais informações necessárias para o funcionamento do sistema.

A modelagem deve refletir o domínio da aplicação e permanecer independente do canal de comunicação utilizado.

---

# Princípios

A persistência deve seguir os seguintes princípios:

- refletir o Modelo de Domínio;
- evitar duplicação de informações;
- manter integridade referencial;
- preservar histórico quando necessário;
- armazenar apenas informações relevantes ao domínio.

---

# Entidades Persistidas

## Usuário

Representa o proprietário do Perfil Financeiro.

Campos mínimos:

- id
- nome
- email
- senha
- criado_em
- atualizado_em

Relacionamentos:

- 1 Perfil Financeiro

---

## Perfil Financeiro

Representa o contexto financeiro persistente do usuário.

Campos mínimos:

- id
- usuario_id
- criado_em
- atualizado_em

Relacionamentos:

- N Receitas
- N Despesas
- N Cartões
- N Compras Parceladas
- N Compromissos Financeiros
- N Metas Financeiras

---

## Receita

Campos mínimos:

- id
- perfil_id
- descrição
- categoria
- valor
- recorrente
- data_referência
- criado_em

---

## Despesa

Campos mínimos:

- id
- perfil_id
- descrição
- categoria
- valor
- recorrente
- data_referência
- criado_em

---

## Cartão de Crédito

Campos mínimos:

- id
- perfil_id
- nome
- limite
- dia_fechamento
- dia_vencimento
- criado_em

O sistema não armazena:

- número do cartão;
- CVV;
- senha.

---

## Compra Parcelada

Campos mínimos:

- id
- perfil_id
- cartão_id
- descrição
- valor_total
- quantidade_parcelas
- parcelas_restantes
- juros
- data_compra
- criado_em

---

## Parcela

Campos mínimos:

- id
- compra_id
- número
- valor
- vencimento
- status

Status possíveis:

- pendente
- paga

---

## Compromisso Financeiro

Campos mínimos:

- id
- perfil_id
- descrição
- valor
- vencimento
- recorrente
- ativo

---

## Meta Financeira

Campos mínimos:

- id
- perfil_id
- descrição
- valor_objetivo
- prazo
- status

Status possíveis:

- ativa
- concluída
- cancelada

---

# Relacionamentos

Usuário

↓

Perfil Financeiro (1:1)

↓

Receitas (1:N)

↓

Despesas (1:N)

↓

Cartões (1:N)

↓

Compras Parceladas (1:N)

↓

Parcelas (1:N)

↓

Compromissos Financeiros (1:N)

↓

Metas Financeiras (1:N)

---

# Integridade

O banco deverá garantir:

- chaves primárias em todas as tabelas;
- chaves estrangeiras para todos os relacionamentos;
- integridade referencial;
- exclusão controlada de registros.

---

# Exclusão de Dados

Sempre que possível, utilizar exclusão lógica (soft delete).

O histórico financeiro possui valor para futuras análises.

Registros críticos não devem ser removidos fisicamente.

---

# Auditoria

Sempre que aplicável, registrar:

- data de criação;
- data de atualização.

No futuro, o sistema poderá armazenar também:

- responsável pela alteração;
- motivo da alteração.

---

# Índices

Devem existir índices para:

- usuário;
- perfil financeiro;
- datas;
- compras parceladas;
- parcelas;
- compromissos ativos.

O objetivo é otimizar consultas frequentes.

---

# Persistência do Perfil Financeiro

O Perfil Financeiro representa o estado atual conhecido do usuário.

Ele deve permanecer consistente entre diferentes Sessões de Consultoria.

Todas as alterações devem ser persistidas imediatamente após confirmação do usuário.

---

# Simulações

Simulações não devem gerar registros permanentes.

Todo processamento deve ocorrer apenas em memória.

Após o encerramento da simulação, nenhum dado temporário deverá permanecer armazenado.

---

# Segurança

Nunca persistir:

- senhas bancárias;
- tokens bancários;
- CVV;
- número completo do cartão;
- credenciais de Open Finance.

---

# Escalabilidade

A modelagem deverá permitir:

- novos tipos de receita;
- novas categorias de despesas;
- novos meios de pagamento;
- novos tipos de compromisso financeiro;
- novas funcionalidades futuras.

Sem necessidade de grandes alterações estruturais.

---

# Consistência

Sempre que houver conflito entre informações persistidas e novas informações fornecidas pelo usuário, deverá prevalecer a informação confirmada mais recente.

---

# Considerações Finais

O banco de dados deve representar exclusivamente fatos conhecidos sobre a realidade financeira do usuário.

A persistência existe para sustentar o Perfil Financeiro e fornecer contexto confiável para o Financial Engine e para as futuras Sessões de Consultoria.