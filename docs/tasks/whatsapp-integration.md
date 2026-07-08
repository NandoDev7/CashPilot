# Task 004 — WhatsApp Integration

## Status

Planejada

---

# Objetivo

Implementar a integração do CashPilot com o WhatsApp como canal principal de comunicação.

Esta etapa permitirá que usuários interajam com o sistema através de mensagens naturais.

---

# Contexto

O WhatsApp será a primeira interface de usuário do CashPilot.

Entretanto, ele deve ser tratado apenas como um meio de comunicação.

Toda lógica de negócio permanecerá dentro da aplicação.

---

# Escopo

Esta tarefa contempla:

- conexão com WhatsApp;
- recebimento de mensagens;
- envio de respostas;
- identificação de usuários;
- integração com API;
- gerenciamento básico de sessão.

---

# Fora do Escopo

Esta tarefa não contempla:

- regras financeiras;
- cálculos;
- interpretação de mensagens;
- recomendações;
- armazenamento de dados financeiros diretamente pelo WhatsApp.

---

# Tecnologia

Implementação inicial:

- Baileys como biblioteca de integração WhatsApp.

A escolha da biblioteca pode ser alterada futuramente sem impacto no domínio.

---

# Arquitetura

Fluxo esperado:

```
Usuário

↓

WhatsApp

↓

Baileys

↓

WhatsApp Gateway

↓

API

↓

Application Layer

↓

Resposta

↓

WhatsApp Gateway

↓

Usuário
```

---

# Responsabilidades do WhatsApp Gateway

O componente será responsável por:

- conectar ao WhatsApp;
- receber mensagens;
- identificar remetente;
- encaminhar mensagens;
- enviar respostas.

---

# Responsabilidades que NÃO pertencem ao WhatsApp Gateway

Não deve:

- calcular valores;
- interpretar intenção;
- consultar regras financeiras;
- acessar banco diretamente;
- criar recomendações.

---

# Identificação de Usuário

Cada usuário do WhatsApp deve ser associado a um usuário do CashPilot.

A estratégia inicial poderá utilizar:

- número de telefone;
- identificação externa.

Essa associação deve ser definida antes da implementação final.

---

# Fluxo de Mensagem

Exemplo:

Usuário:

```
Comprei um monitor de R$1200 em 10 vezes.
```

Processamento:

```
WhatsApp

↓

Baileys

↓

API

↓

AI Interpreter

↓

Intent:
CREATE_INSTALLMENT_PURCHASE

↓

Application Layer

↓

Financial Core

↓

Resposta

↓

WhatsApp
```

---

# Tratamento de Erros

Erros técnicos não devem ser enviados diretamente ao usuário.

Exemplo:

Erro interno:

```
DATABASE_CONNECTION_FAILED
```

Resposta ao usuário:

```
Não consegui processar sua solicitação neste momento. Tente novamente.
```

---

# Segurança

O componente deve garantir:

- autenticação da sessão WhatsApp;
- proteção das credenciais;
- ausência de exposição de dados sensíveis.

Nunca armazenar:

- QR codes em produção;
- tokens públicos;
- credenciais em código.

---

# Critérios de Aceitação

A tarefa será considerada concluída quando:

- WhatsApp conseguir conectar;
- mensagens forem recebidas;
- mensagens forem encaminhadas para a API;
- respostas forem enviadas ao usuário;
- múltiplos usuários puderem ser identificados.

---

# Testes Necessários

Criar testes para:

- recebimento de mensagens;
- envio de respostas;
- associação de usuário;
- falhas de conexão;
- mensagens inválidas.

---

# Dependências

Documentos obrigatórios:

- docs/user-flows.md
- docs/conversation-patterns.md
- docs/architecture.md
- docs/api.md
- docs/adr/ai-role.md

---

# Resultado Esperado

Ao final desta tarefa, o usuário poderá conversar com o CashPilot através do WhatsApp.

O WhatsApp funcionará apenas como interface, mantendo toda inteligência e regras dentro da aplicação.

---

# Observações para IA

Ao implementar esta tarefa:

- não colocar lógica financeira no gateway;
- não acessar banco diretamente;
- não criar respostas inteligentes manualmente;
- manter a integração isolada;
- respeitar a arquitetura definida.