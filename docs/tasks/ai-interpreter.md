# Task 003 — AI Interpreter

## Status

Planejada

---

# Objetivo

Implementar o componente responsável por interpretar mensagens em linguagem natural e transformá-las em informações estruturadas que possam ser utilizadas pelo CashPilot.

---

# Contexto

Usuários não devem precisar utilizar comandos rígidos ou formulários para interagir com o CashPilot.

O sistema deve compreender mensagens naturais e identificar:

- intenção do usuário;
- informações fornecidas;
- informações ausentes;
- necessidade de perguntas adicionais.

A Inteligência Artificial será utilizada como camada de interpretação.

---

# Escopo

Esta tarefa contempla:

- criação da interface do AI Interpreter;
- integração com modelo de linguagem;
- classificação de intenção;
- extração de informações;
- validação da resposta da IA;
- transformação de linguagem natural em dados estruturados.

---

# Fora do Escopo

Esta tarefa não contempla:

- cálculos financeiros;
- recomendações;
- regras financeiras;
- alteração do banco de dados;
- tomada de decisão financeira.

---

# Requisitos Relacionados

- RF-008 — Interpretação de mensagens.
- RF-010 — Comunicação em linguagem natural.

---

# Regras de Negócio Relacionadas

- A IA não pode inventar informações.
- Informações não fornecidas devem permanecer ausentes.
- A IA deve solicitar dados quando necessário.
- A IA não executa decisões financeiras.
- Toda alteração permanente depende da aplicação.

---

# Responsabilidade do AI Interpreter

O componente deve receber:

Entrada:

```
Mensagem do usuário
```

Exemplo:

```
Comprei um celular de R$3000 em 12 vezes no Nubank.
```

E retornar:

```json
{
    "intent": "CREATE_INSTALLMENT_PURCHASE",
    "confidence": 0.95,
    "data": {
        "description": "celular",
        "amount": 3000,
        "installments": 12,
        "payment_method": "Nubank"
    },
    "missing_information": []
}
```

---

# Intenções Suportadas

Inicialmente:

## CREATE_INCOME

Registrar receita.

---

## CREATE_EXPENSE

Registrar despesa.

---

## CREATE_INSTALLMENT_PURCHASE

Registrar compra parcelada.

---

## CONSULT_FINANCIAL_STATUS

Consultar situação financeira.

---

## SIMULATE_PURCHASE

Simular uma decisão financeira.

---

## UPDATE_INFORMATION

Atualizar informação existente.

---

# Informações Extraídas

A IA pode extrair:

- valores;
- datas;
- descrições;
- categorias;
- quantidade de parcelas;
- nomes de cartões;
- objetivos financeiros.

---

# Informações Não Permitidas

A IA nunca deve criar:

- renda estimada;
- despesas estimadas;
- limites financeiros;
- informações bancárias;
- decisões baseadas em suposição.

---

# Arquitetura

Fluxo:

```
Mensagem

↓

AI Interpreter

↓

Intent + Dados Estruturados

↓

Application Layer

↓

Domínio
```

---

# Interface Esperada

O componente deve possuir uma interface independente do modelo utilizado.

Exemplo conceitual:

```
AIInterpreter

+ interpret(message)

return StructuredIntent
```

---

# Independência de Modelo

A implementação deve permitir troca de:

- modelo local;
- API externa;
- provedor de IA.

Exemplos:

- Ollama;
- OpenAI;
- outros modelos compatíveis.

A aplicação não deve depender diretamente de um fornecedor.

---

# Tratamento de Respostas Inválidas

Caso a IA retorne dados inconsistentes:

Exemplo:

```json
{
    "amount": "abc"
}
```

O sistema deve:

- rejeitar;
- solicitar nova interpretação;
- registrar erro quando necessário.

---

# Critérios de Aceitação

A tarefa será considerada concluída quando:

- mensagens puderem ser interpretadas;
- intenções forem identificadas;
- informações forem extraídas;
- dados incompletos gerarem perguntas;
- modelo de IA puder ser substituído sem alterar o domínio.

---

# Testes Necessários

Criar testes para:

- identificação correta de intenção;
- extração de valores;
- extração de parcelas;
- mensagens incompletas;
- respostas inválidas da IA;
- troca de implementação do modelo.

---

# Dependências

Documentos obrigatórios:

- docs/conversation-patterns.md
- docs/architecture.md
- docs/coding-standards.md
- docs/testing.md
- docs/adr/ai-role.md

---

# Resultado Esperado

Ao final desta tarefa, o CashPilot possuirá uma camada de interpretação capaz de transformar conversas humanas em informações estruturadas.

A IA será uma interface inteligente, enquanto as decisões financeiras continuarão sob responsabilidade do sistema.

---

# Observações para IA

Ao implementar esta tarefa:

- não colocar regras financeiras no prompt;
- não permitir que o modelo tome decisões;
- não salvar dados diretamente;
- validar sempre a saída gerada;
- manter o componente substituível.