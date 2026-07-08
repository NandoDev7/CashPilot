# Fluxos do Usuário

## Objetivo

Este documento descreve os principais fluxos de interação entre o usuário e o CashPilot.

Os fluxos representam o comportamento esperado do sistema durante uma Sessão de Consultoria.

Independentemente do canal utilizado, todos os fluxos devem seguir os princípios definidos neste documento.

---

# Fluxo Geral de uma Sessão de Consultoria

Todo atendimento deverá seguir a seguinte sequência lógica:

1. O usuário inicia uma conversa.
2. O sistema identifica a intenção principal.
3. O sistema consulta o Perfil Financeiro.
4. O sistema verifica se possui informações suficientes.
5. Caso necessário, solicita informações adicionais.
6. O Financial Engine realiza a análise.
7. O sistema apresenta a resposta.
8. Caso novas informações tenham sido fornecidas, o Perfil Financeiro é atualizado.
9. A sessão é encerrada.

---

# Fluxo 1 — Registrar uma Receita

## Objetivo

Permitir que o usuário registre uma nova fonte de receita.

### Exemplo

Usuário:

> Recebi meu salário de R$ 4.500.

Fluxo esperado:

1. Identificar intenção.
2. Extrair valor.
3. Identificar tipo da receita.
4. Registrar a receita.
5. Atualizar o Perfil Financeiro.
6. Confirmar o registro.

Resultado esperado:

> Receita registrada com sucesso.

---

# Fluxo 2 — Registrar uma Despesa

## Objetivo

Registrar uma despesa informada pelo usuário.

### Exemplo

Usuário:

> Paguei R$ 120 de internet.

Fluxo esperado:

1. Identificar despesa.
2. Extrair valor.
3. Identificar categoria.
4. Registrar a despesa.
5. Atualizar o Perfil Financeiro.
6. Confirmar o registro.

---

# Fluxo 3 — Registrar Compra Parcelada

## Objetivo

Registrar uma compra parcelada.

### Exemplo

Usuário:

> Comprei um notebook de R$ 4.800 em 12 vezes no Nubank.

Fluxo esperado:

1. Identificar compra.
2. Extrair valor.
3. Extrair quantidade de parcelas.
4. Identificar cartão.
5. Verificar se faltam informações.
6. Registrar a compra.
7. Criar compromissos futuros.
8. Atualizar Perfil Financeiro.
9. Confirmar o registro.

---

# Fluxo 4 — Atualizar Informações

## Objetivo

Atualizar dados existentes.

### Exemplo

Usuário:

> Meu salário aumentou para R$ 5.200.

Fluxo esperado:

1. Detectar alteração.
2. Localizar informação existente.
3. Solicitar confirmação, quando necessário.
4. Atualizar Perfil Financeiro.
5. Confirmar atualização.

---

# Fluxo 5 — Consultar Situação Financeira

## Objetivo

Responder perguntas utilizando o Perfil Financeiro.

### Exemplo

Usuário:

> Como está minha situação financeira?

Fluxo esperado:

1. Consultar Perfil Financeiro.
2. Executar análise.
3. Gerar resumo.
4. Apresentar informações relevantes.

---

# Fluxo 6 — Simular uma Compra

## Objetivo

Permitir que o usuário analise uma compra antes de realizá-la.

### Exemplo

Usuário:

> Posso comprar um celular de R$ 3.000 em 10 vezes?

Fluxo esperado:

1. Identificar intenção.
2. Extrair informações da compra.
3. Consultar Perfil Financeiro.
4. Verificar informações ausentes.
5. Caso necessário, solicitar dados.
6. Executar simulação.
7. Gerar recomendação.
8. Explicar os resultados.

A simulação nunca altera o Perfil Financeiro.

---

# Fluxo 7 — Informações Insuficientes

## Objetivo

Garantir que nenhuma análise seja realizada com dados incompletos.

### Exemplo

Usuário:

> Posso comprar uma moto?

Fluxo esperado:

1. Identificar intenção.
2. Detectar ausência de informações.
3. Solicitar apenas os dados necessários.
4. Aguardar resposta.
5. Continuar a análise.

O sistema nunca deve presumir informações.

---

# Fluxo 8 — Consultar Perfil Financeiro

## Objetivo

Permitir que o usuário visualize as informações atualmente conhecidas.

### Exemplo

Usuário:

> O que você sabe sobre minha vida financeira?

Fluxo esperado:

1. Consultar Perfil Financeiro.
2. Organizar informações.
3. Apresentar resumo estruturado.

---

# Fluxo 9 — Corrigir Informações

## Objetivo

Permitir que o usuário corrija dados previamente registrados.

### Exemplo

Usuário:

> Na verdade meu salário é R$ 4.800.

Fluxo esperado:

1. Identificar informação existente.
2. Confirmar alteração.
3. Atualizar Perfil Financeiro.
4. Registrar histórico.
5. Confirmar atualização.

---

# Fluxo 10 — Encerrar Sessão

Uma Sessão de Consultoria será considerada encerrada quando:

- a solicitação do usuário for atendida;
- nenhuma informação adicional for necessária;
- a resposta tiver sido apresentada.

O encerramento da sessão não remove o contexto armazenado no Perfil Financeiro.

---

# Situações Excepcionais

## Dados inconsistentes

Quando forem detectadas informações conflitantes, o sistema deverá solicitar confirmação antes de atualizar o Perfil Financeiro.

---

## Dados insuficientes

O sistema deverá interromper a análise até que as informações necessárias sejam fornecidas.

---

## Solicitação não compreendida

Caso não seja possível identificar a intenção do usuário, o sistema deverá solicitar esclarecimentos.

---

## Erros internos

Caso ocorra alguma falha inesperada, o sistema deverá informar o usuário de forma clara, evitando mensagens técnicas.

---

# Princípios Gerais

Todos os fluxos devem respeitar os seguintes princípios:

- Utilizar apenas informações conhecidas.
- Nunca presumir dados.
- Fazer perguntas somente quando necessário.
- Atualizar o Perfil Financeiro apenas após confirmação.
- Explicar todas as recomendações.
- Utilizar linguagem simples e objetiva.