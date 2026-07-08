# Regras de Negócio

## Objetivo

Este documento define as regras de negócio do CashPilot.

As regras descritas aqui representam o comportamento oficial do sistema e devem ser seguidas independentemente da tecnologia utilizada.

Caso exista conflito entre este documento e qualquer outro, este documento possui prioridade.

---

# BR-001 — O usuário é a fonte da verdade

Toda informação financeira armazenada deve ter sido informada ou confirmada pelo usuário.

O sistema nunca poderá criar informações por conta própria.

---

# BR-002 — Nunca presumir informações

Caso uma informação necessária para realizar uma análise esteja ausente, o sistema deverá solicitar essa informação ao usuário.

Exemplo:

Usuário:

"Posso comprar um notebook?"

Resposta esperada:

"Qual é o valor do notebook?"

Jamais:

"Vou considerar um notebook de R$ 5.000."

---

# BR-003 — Atualização do Perfil Financeiro

Sempre que o usuário informar uma alteração financeira, o Perfil Financeiro deverá ser atualizado.

Caso exista uma informação anterior equivalente, ela deverá ser substituída somente após confirmação do usuário.

---

# BR-004 — Cada informação possui um único valor vigente

Não poderão existir duas rendas principais simultâneas para o mesmo usuário, exceto quando forem explicitamente cadastradas como fontes diferentes.

O mesmo princípio se aplica para:

- salário principal;
- limite de cartão;
- aluguel;
- mensalidades;
- despesas recorrentes.

---

# BR-005 — Compras parceladas geram compromissos futuros

Toda compra parcelada deverá gerar parcelas futuras.

Cada parcela deverá possuir:

- valor;
- mês de vencimento;
- quantidade restante.

---

# BR-006 — Simulações nunca alteram dados reais

Qualquer simulação deverá utilizar uma cópia temporária do Perfil Financeiro.

Após a conclusão da simulação, nenhuma alteração deverá permanecer registrada.

---

# BR-007 — Recomendações utilizam apenas informações conhecidas

As recomendações deverão considerar exclusivamente informações presentes no Perfil Financeiro.

Caso existam informações insuficientes, o sistema deverá interromper a análise e solicitar os dados necessários.

---

# BR-008 — Toda recomendação deve possuir justificativa

O sistema nunca deverá responder apenas "Sim" ou "Não".

Toda resposta deverá explicar os fatores considerados.

Exemplo:

- renda considerada;
- despesas consideradas;
- parcelamentos existentes;
- impacto financeiro estimado.

---

# BR-009 — O usuário toma a decisão final

O sistema poderá recomendar ações.

Nunca poderá decidir pelo usuário.

Exemplos incorretos:

"Você deve comprar."

"Você não pode comprar."

Exemplos corretos:

"Considerando seu cenário atual, essa compra aumentará seus compromissos mensais em aproximadamente R$ 420."

---

# BR-010 — Informações históricas não devem ser apagadas

Sempre que possível, alterações relevantes deverão permanecer registradas para fins de histórico.

O histórico não representa o Perfil Financeiro atual.

Representa sua evolução.

---

# BR-011 — Datas possuem prioridade

Sempre que existir conflito entre duas informações semelhantes, a mais recente deverá ser considerada, desde que tenha sido confirmada pelo usuário.

---

# BR-012 — Parcelas encerradas deixam de impactar projeções

Após o pagamento da última parcela, o compromisso correspondente deverá deixar de ser considerado nas projeções futuras.

O histórico deverá permanecer disponível.

---

# BR-013 — Compromissos recorrentes permanecem ativos

Despesas recorrentes somente deixarão de existir quando o usuário informar seu encerramento.

O sistema nunca deverá removê-las automaticamente.

---

# BR-014 — Juros devem ser explicitamente informados

O sistema nunca calculará juros presumidos.

Caso o usuário não informe juros, a compra será considerada sem juros.

---

# BR-015 — O sistema trabalha com fatos conhecidos

Toda análise deve ser baseada apenas em informações registradas.

Eventos futuros não informados jamais poderão ser considerados.

---

# BR-016 — Mudanças financeiras exigem confirmação

Quando houver indícios de alteração de renda, despesas ou cartões, o sistema deverá solicitar confirmação antes de modificar o Perfil Financeiro.

---

# BR-017 — Consultas utilizam o estado atual do Perfil Financeiro

Toda Sessão de Consultoria deverá utilizar a versão mais recente do Perfil Financeiro disponível no momento da consulta.

---

# BR-018 — Explicações devem ser compreensíveis

As respostas deverão utilizar linguagem simples.

Sempre que possível, evitar termos técnicos ou financeiros complexos.

---

# BR-019 — O sistema deve ser transparente

Sempre que solicitado, o usuário poderá consultar quais informações foram utilizadas para produzir uma recomendação.

---

# BR-020 — O sistema admite incerteza

Caso não existam informações suficientes para produzir uma recomendação confiável, o sistema deverá informar essa limitação e solicitar os dados necessários.

Nunca deverá inventar uma resposta apenas para responder.

---

# Hierarquia das Regras

Em caso de conflito entre regras, deve-se seguir a seguinte prioridade:

1. O usuário é a fonte da verdade.
2. Nunca presumir informações.
3. O Perfil Financeiro representa apenas fatos conhecidos.
4. O Financial Engine executa toda lógica financeira.
5. A IA apenas interpreta e comunica resultados.

---

# Considerações Finais

Estas regras representam o comportamento oficial do CashPilot.

Qualquer nova funcionalidade implementada deverá respeitar todas as regras descritas neste documento.

Caso uma funcionalidade exija exceções, uma nova regra deverá ser criada ou uma ADR deverá registrar formalmente essa decisão antes da implementação.