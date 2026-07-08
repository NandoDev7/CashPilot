# Specification — Income

## Status

Defined

---

# Objetivo

Definir o comportamento, estrutura e regras relacionadas ao gerenciamento de receitas no CashPilot.

Uma receita representa uma entrada financeira recebida ou planejada pelo usuário.

---

# Conceito

Uma receita é um registro financeiro que representa qualquer valor recebido pelo usuário.

Exemplos:

- salário;
- renda extra;
- pagamento de trabalho;
- comissão;
- investimentos;
- outras fontes de entrada.

---

# Responsabilidade

O módulo de receitas deve permitir:

- registrar entradas financeiras;
- identificar fontes de renda;
- acompanhar histórico de recebimentos;
- alimentar análises financeiras;
- permitir projeções futuras.

---

# Modelo de Dados

Uma receita possui:

```
Income

id
userId
description
amount
type
date
createdAt
updatedAt
```

---

# Campos

## id

Identificador único da receita.

Tipo:

```
UUID
```

Obrigatório:

Sim

---

## userId

Identificador do usuário proprietário da receita.

Obrigatório:

Sim

Regra:

Uma receita nunca pode pertencer a outro usuário.

---

## description

Descrição da origem da receita.

Exemplos:

```
Salário mensal
Freelance de desenvolvimento
Comissão
```

Obrigatório:

Sim

---

## amount

Valor recebido.

Exemplo:

```
3500.00
```

Obrigatório:

Sim

Regras:

- deve ser maior que zero;
- não pode possuir valor negativo.

---

## type

Tipo da receita.

Exemplos:

```
FIXED
VARIABLE
EXTRA
```

---

### FIXED

Receita previsível.

Exemplos:

- salário;
- aposentadoria;
- mensalidade recebida.

---

### VARIABLE

Receita que pode variar.

Exemplos:

- comissão;
- vendas;
- trabalhos ocasionais.

---

### EXTRA

Entradas pontuais.

Exemplos:

- bônus;
- presentes;
- pagamentos inesperados.

---

## date

Data de recebimento ou previsão.

Obrigatório:

Sim

---

## createdAt

Data de criação do registro.

Obrigatório:

Sim

---

## updatedAt

Data da última alteração.

Obrigatório:

Sim

---

# Regras de Negócio

## Valor positivo

Uma receita sempre deve possuir valor maior que zero.

Inválido:

```
amount = -500
```

Válido:

```
amount = 500
```

---

## Proprietário

Uma receita pertence exclusivamente ao usuário que criou o registro.

Nenhum usuário pode:

- visualizar;
- alterar;
- excluir

receitas de outro usuário.

---

## Dados explícitos

O sistema nunca deve criar uma receita baseado em suposição.

Exemplo:

Usuário:

```
Talvez eu ganhe R$1000 a mais no próximo mês.
```

Isso não cria automaticamente uma receita.

---

## Confirmação

Quando uma receita for criada através de conversa, o sistema deve confirmar os dados.

Exemplo:

Usuário:

```
Recebi meu salário de 4000 reais.
```

Sistema:

```
Confirmar registro de receita:

Descrição:
Salário

Valor:
R$4000
```

---

# Fluxo de Criação

```
Usuário informa recebimento

↓

AI Interpreter identifica dados

↓

Sistema valida informações

↓

Usuário confirma

↓

Income é criado

↓

Financial Profile é atualizado
```

---

# Validações

Antes de salvar:

Validar:

- existência do usuário;
- valor válido;
- descrição preenchida;
- tipo válido;
- data válida.

---

# Integrações

A receita será utilizada por:

## Financial Engine

Para:

- cálculo de saldo;
- análise de capacidade financeira;
- projeções futuras.

---

## AI Interpreter

Para:

- identificar entradas financeiras;
- extrair valores;
- identificar origem da receita.

---

## Conversation Layer

Para:

- confirmar registros;
- solicitar informações ausentes.

---

# Casos de Uso

## Registrar salário

Entrada:

```
Recebi meu salário de R$5000
```

Resultado:

```
Income criada

Tipo:
FIXED

Valor:
5000
```

---

## Registrar renda variável

Entrada:

```
Ganhei R$800 fazendo um trabalho extra
```

Resultado:

```
Income criada

Tipo:
VARIABLE

Valor:
800
```

---

# Casos Inválidos

## Valor negativo

Entrada:

```
amount = -100
```

Resultado:

Erro de validação.

---

## Tipo inexistente

Entrada:

```
type = UNKNOWN
```

Resultado:

Rejeitar operação.

---

# Testes Necessários

Devem existir testes para:

- criação de receita;
- validação de valor;
- validação de usuário;
- tipos de receita;
- confirmação antes de salvar;
- consulta de receitas.

---

# Considerações Finais

A entidade Income representa uma das principais bases de análise financeira do CashPilot.

Receitas devem ser registradas de forma clara e confiável, pois influenciam diretamente:

- fluxo de caixa;
- projeções;
- análises;
- recomendações financeiras.