# API

## Objetivo

Este documento define os contratos da API do CashPilot.

A API é responsável por expor os serviços da aplicação para diferentes canais de comunicação, como WhatsApp, aplicações web e aplicativos móveis.

Os endpoints definidos neste documento representam a interface oficial entre clientes e o domínio da aplicação.

---

# Princípios

A API deve seguir os seguintes princípios:

- ser orientada ao domínio;
- manter baixo acoplamento;
- utilizar JSON como formato de comunicação;
- retornar respostas consistentes;
- nunca expor detalhes internos da aplicação.

---

# Base URL

Durante o desenvolvimento:

```

/api/v1

```

---

# Versionamento

Toda alteração incompatível deverá gerar uma nova versão da API.

Exemplo:

```

/api/v1
/api/v2

```

---

# Autenticação

As rotas protegidas deverão exigir autenticação.

A estratégia de autenticação será definida durante a implementação.

Este documento apenas estabelece que usuários autenticados poderão acessar exclusivamente seus próprios dados.

---

# Usuários

## Criar usuário

POST /users

Objetivo:

Cadastrar um novo usuário.

---

## Autenticar

POST /users/login

Objetivo:

Autenticar um usuário.

---

## Consultar usuário

GET /users/me

Objetivo:

Retornar os dados do usuário autenticado.

---

# Perfil Financeiro

## Consultar Perfil Financeiro

GET /financial-profile

Objetivo:

Retornar o estado atual conhecido do Perfil Financeiro.

---

## Atualizar Perfil Financeiro

PATCH /financial-profile

Objetivo:

Atualizar informações persistidas.

Todas as alterações deverão respeitar as Regras de Negócio.

---

# Receitas

## Listar receitas

GET /incomes

---

## Registrar receita

POST /incomes

---

## Atualizar receita

PUT /incomes/{id}

---

## Remover receita

DELETE /incomes/{id}

---

# Despesas

## Listar despesas

GET /expenses

---

## Registrar despesa

POST /expenses

---

## Atualizar despesa

PUT /expenses/{id}

---

## Remover despesa

DELETE /expenses/{id}

---

# Cartões

## Listar cartões

GET /credit-cards

---

## Cadastrar cartão

POST /credit-cards

---

## Atualizar cartão

PUT /credit-cards/{id}

---

## Remover cartão

DELETE /credit-cards/{id}

---

# Compras Parceladas

## Listar compras

GET /installments

---

## Registrar compra

POST /installments

---

## Atualizar compra

PUT /installments/{id}

---

## Remover compra

DELETE /installments/{id}

---

# Compromissos Financeiros

## Listar compromissos

GET /financial-commitments

---

## Criar compromisso

POST /financial-commitments

---

## Atualizar compromisso

PUT /financial-commitments/{id}

---

## Remover compromisso

DELETE /financial-commitments/{id}

---

# Metas Financeiras

## Listar metas

GET /goals

---

## Criar meta

POST /goals

---

## Atualizar meta

PUT /goals/{id}

---

## Remover meta

DELETE /goals/{id}

---

# Sessão de Consultoria

## Iniciar sessão

POST /consulting-session

Objetivo:

Criar uma nova Sessão de Consultoria.

---

## Enviar mensagem

POST /consulting-session/{id}/messages

Objetivo:

Enviar uma mensagem para a IA.

Fluxo esperado:

1. Receber mensagem.
2. Interpretar intenção.
3. Consultar Perfil Financeiro.
4. Executar Financial Engine.
5. Retornar resposta.

---

## Encerrar sessão

POST /consulting-session/{id}/finish

Objetivo:

Encerrar uma Sessão de Consultoria.

---

# Simulações

## Criar simulação

POST /simulations

Objetivo:

Executar uma simulação financeira.

A simulação nunca altera dados persistidos.

---

# Health Check

GET /health

Objetivo:

Verificar disponibilidade da aplicação.

---

# Formato de Resposta

Todas as respostas deverão seguir uma estrutura consistente.

Resposta de sucesso:

```json
{
    "success": true,
    "data": {}
}
```

Resposta de erro:

```json
{
    "success": false,
    "error": {
        "code": "RESOURCE_NOT_FOUND",
        "message": "Resource not found."
    }
}
```

---

# Códigos HTTP

200 OK

Operação realizada com sucesso.

---

201 Created

Recurso criado.

---

204 No Content

Recurso removido.

---

400 Bad Request

Requisição inválida.

---

401 Unauthorized

Usuário não autenticado.

---

403 Forbidden

Usuário sem permissão.

---

404 Not Found

Recurso inexistente.

---

409 Conflict

Conflito de estado.

---

422 Unprocessable Entity

Falha de validação.

---

500 Internal Server Error

Erro inesperado.

---

# Regras Gerais

A API nunca deverá:

- executar regras financeiras diretamente;
- interpretar linguagem natural;
- acessar IA diretamente;
- manipular banco de dados sem passar pela camada de aplicação.

A API apenas coordena chamadas para os componentes apropriados.

---

# Considerações Finais

A API representa um contrato estável entre clientes e a aplicação.

Sua estrutura deve permanecer consistente mesmo que novas funcionalidades sejam adicionadas ao sistema.

Toda evolução da API deverá preservar a separação entre comunicação, domínio e persistência definida na arquitetura do CashPilot.