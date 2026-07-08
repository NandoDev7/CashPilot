# ADR 002 — Papel da Inteligência Artificial

## Status

Aceito

---

# Contexto

O CashPilot possui inteligência artificial como um dos seus principais diferenciais.

Porém, decisões financeiras exigem confiabilidade, consistência e previsibilidade.

Modelos de IA podem interpretar linguagem natural com grande eficiência, mas podem apresentar comportamentos inconsistentes quando utilizados para executar regras críticas.

Era necessário definir quais responsabilidades pertencem à IA e quais pertencem ao sistema.

---

# Decisão

A Inteligência Artificial será utilizada exclusivamente como camada de interpretação e comunicação.

A IA será responsável por:

- compreender mensagens do usuário;
- identificar intenções;
- extrair informações financeiras fornecidas;
- solicitar informações ausentes;
- transformar dados estruturados em respostas naturais.

A IA não será responsável por:

- realizar cálculos financeiros;
- criar regras de negócio;
- decidir recomendações financeiras;
- alterar dados diretamente;
- armazenar informações.

---

# Arquitetura Definida

O fluxo oficial será:

```
Usuário

↓

IA Interpreter

↓

Application Layer

↓

Financial Engine

↓

Resultado Estruturado

↓

IA Interpreter

↓

Usuário
```

---

# Motivação

Separar interpretação de decisão permite:

- maior confiabilidade;
- testes automatizados;
- substituição do modelo de IA;
- redução de erros;
- controle das regras financeiras.

---

# Responsabilidades da IA

## Entrada

A IA recebe mensagens em linguagem natural.

Exemplo:

> Comprei um notebook de 3000 reais em 12 vezes no Nubank.

A IA deve transformar em:

```json
{
  "intent": "create_installment_purchase",
  "data": {
    "description": "notebook",
    "amount": 3000,
    "installments": 12,
    "payment_method": "Nubank"
  }
}
```

---

## Saída

A IA recebe resultados estruturados do sistema e transforma em uma resposta compreensível.

Exemplo:

Entrada do sistema:

```json
{
  "monthly_commitment": 500,
  "recommendation": "caution"
}
```

Saída:

> Essa compra aumenta seus compromissos mensais em R$500. Recomendo avaliar antes de confirmar.

---

# Responsabilidades do Sistema

O sistema será responsável por:

- validar dados;
- calcular valores;
- executar simulações;
- aplicar regras financeiras;
- persistir informações.

---

# Consequências Positivas

- Maior segurança nas análises financeiras.
- Regras testáveis.
- Independência de modelo de IA.
- Menor risco de respostas incorretas.

---

# Consequências Negativas

- Maior complexidade inicial.
- Necessidade de criar uma camada financeira própria.
- Maior quantidade de código fora do modelo de IA.

---

# Decisões Futuras

A escolha do modelo de IA poderá mudar sem alterar o domínio da aplicação.

Exemplos:

- modelos locais;
- APIs externas;
- modelos especializados.

A arquitetura deve permanecer compatível com qualquer opção.

---

# Considerações Finais

A IA é uma interface inteligente entre o usuário e o sistema.

Ela facilita a comunicação, mas as decisões financeiras permanecem sob controle das regras implementadas no CashPilot.