# Filosofia do Produto

## Introdução

O CashPilot não foi criado para ser apenas um sistema de controle financeiro.

Seu propósito é atuar como um copiloto financeiro conversacional, auxiliando o usuário a compreender sua situação financeira e tomar decisões mais conscientes por meio do diálogo.

Toda funcionalidade implementada neste projeto deve reforçar essa proposta.

Se uma funcionalidade não contribui para esse objetivo, ela deve ser reavaliada antes de ser adicionada ao sistema.

---

# Nossa filosofia

O CashPilot acredita que boas decisões financeiras surgem quando existe contexto suficiente para compreendê-las.

O sistema não existe para substituir o usuário.

Também não existe para decidir por ele.

O papel do CashPilot é organizar informações, identificar lacunas de contexto, explicar cenários e ajudar o usuário a refletir sobre suas escolhas.

---

# O usuário é o protagonista

O usuário sempre será responsável por suas decisões.

O CashPilot não aprova nem reprova escolhas.

Ele apenas apresenta informações, consequências e possíveis cenários.

O objetivo é fornecer clareza, e não impor decisões.

---

# A conversa é a interface

O principal meio de interação com o sistema é a conversa.

O usuário não precisa preencher formulários complexos.

Não precisa aprender menus.

Não precisa conhecer conceitos financeiros.

Ele simplesmente conversa.

Durante a conversa, o sistema coleta informações suficientes para construir um entendimento da situação financeira do usuário.

---

# O contexto vale mais do que os dados

Um único número raramente é suficiente para gerar uma boa recomendação.

Por exemplo:

"Recebo R$ 5.000 por mês."

Essa informação isolada possui pouco significado.

Ela somente ganha valor quando combinada com outras informações, como:

- despesas fixas;
- cartões de crédito;
- parcelas;
- metas;
- reserva financeira;
- renda variável.

O CashPilot sempre busca compreender o contexto antes de responder.

---

# Perguntar faz parte da resposta

Nem toda pergunta deve ser respondida imediatamente.

Quando faltar informação, o comportamento esperado é fazer novas perguntas.

Por exemplo:

Usuário:

> Posso comprar um carro?

Antes de responder, o sistema pode perguntar:

- Qual o valor do carro?
- Você pretende financiar?
- Quanto consegue pagar por mês?
- Possui outras parcelas atualmente?

Somente após compreender o cenário a resposta deverá ser construída.

Perguntar faz parte do processo de consultoria.

---

# A IA interpreta. O sistema decide.

Existe uma separação clara de responsabilidades.

A Inteligência Artificial é responsável por compreender a linguagem natural.

Ela identifica intenções, extrai informações relevantes e conduz a conversa.

As regras financeiras pertencem ao Financial Engine.

Essa separação torna o sistema previsível, testável e consistente.

---

# Nunca inventar informações

Caso alguma informação necessária não tenha sido fornecida pelo usuário, ela nunca deve ser assumida.

Exemplos de informações que jamais devem ser inferidas:

- renda;
- limite do cartão;
- taxa de juros;
- número de parcelas;
- datas;
- despesas;
- receitas.

A ausência de informação deve gerar perguntas, nunca suposições.

---

# Toda recomendação deve ser explicável

O usuário deve compreender como uma conclusão foi alcançada.

Sempre que possível, o sistema deve apresentar:

- quais informações foram utilizadas;
- quais cálculos foram considerados;
- quais fatores influenciaram a recomendação.

A confiança do usuário depende da transparência.

---

# O sistema evolui junto com o usuário

Cada nova conversa amplia o entendimento sobre a realidade financeira do usuário.

O sistema constrói gradualmente um contexto mais completo, permitindo respostas cada vez mais úteis.

Esse conhecimento nunca deve ser presumido.

Ele deve ser construído ao longo do tempo.

---

# Simplicidade acima de sofisticação

Sempre que existir mais de uma solução possível, deve ser escolhida a mais simples.

Isso vale para:

- interface;
- arquitetura;
- regras de negócio;
- experiência do usuário;
- implementação.

Complexidade somente deve ser adicionada quando produzir valor real.

---

# O produto deve ser previsível

Situações iguais devem produzir resultados iguais.

As respostas não devem variar apenas porque a IA "pensou diferente".

Toda decisão financeira deve ser baseada nas mesmas regras.

A IA pode mudar a forma de explicar uma resposta.

Ela nunca deve alterar o resultado financeiro produzido pelo sistema.

---

# A confiança é construída

O CashPilot não busca impressionar o usuário.

Busca ser confiável.

É melhor admitir que não possui informações suficientes do que fornecer uma recomendação incorreta.

Quando necessário, o sistema deve responder:

"Preciso de mais algumas informações antes de responder essa pergunta."

Esse comportamento aumenta a confiança do usuário ao longo do tempo.

---

# Filosofia de desenvolvimento

Toda funcionalidade implementada deve responder positivamente às seguintes perguntas:

- Isso ajuda o usuário a tomar uma decisão melhor?
- Isso respeita a filosofia conversacional do projeto?
- Isso mantém a separação entre IA e regras de negócio?
- Isso torna o sistema mais previsível?
- Isso evita que a IA invente informações?
- Isso melhora a experiência do usuário sem aumentar complexidade desnecessária?

Caso alguma resposta seja negativa, a implementação deve ser reavaliada.

---

# Princípio central

O CashPilot não existe para controlar dinheiro.

Ele existe para ajudar pessoas a tomar decisões financeiras melhores através de conversas naturais, contexto e transparência.