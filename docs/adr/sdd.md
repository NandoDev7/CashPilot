# ADR 001 — Specification-Driven Development (SDD)

## Status

Aceito

---

# Contexto

O CashPilot será desenvolvido utilizando inteligência artificial como ferramenta de apoio ao desenvolvimento.

O uso de agentes de IA aumenta a velocidade de implementação, porém também aumenta o risco de:

- criação de funcionalidades não planejadas;
- decisões arquiteturais inconsistentes;
- código sem alinhamento com a visão do produto;
- implementação sem compreensão do domínio.

Para reduzir esses riscos, foi necessário definir uma metodologia oficial de desenvolvimento.

---

# Decisão

O CashPilot utilizará Specification-Driven Development (SDD) como metodologia principal de desenvolvimento.

Toda implementação deverá ser orientada por especificações previamente definidas.

O desenvolvimento seguirá o fluxo:

```
Especificação

↓

Análise

↓

Planejamento

↓

Implementação

↓

Testes

↓

Validação
```

---

# Motivação

A documentação será considerada a fonte oficial de conhecimento do projeto.

Antes de criar código, deve existir uma compreensão clara:

- do problema;
- do comportamento esperado;
- das regras envolvidas;
- do impacto arquitetural.

---

# Princípios

## Código deriva da especificação

Nenhuma funcionalidade deve existir sem uma definição clara do comportamento esperado.

---

## Documentação é parte do produto

A documentação não é apenas um complemento.

Ela representa as decisões e conhecimento acumulado do projeto.

---

## Implementação incremental

Cada entrega deve possuir:

- objetivo definido;
- escopo limitado;
- critérios de aceitação.

---

# Consequências Positivas

- Menor retrabalho.
- Melhor uso de agentes de IA.
- Maior previsibilidade.
- Código mais consistente.
- Facilidade de manutenção.

---

# Consequências Negativas

- Maior tempo inicial de planejamento.
- Necessidade de manter documentação atualizada.
- Processo de desenvolvimento mais disciplinado.

---

# Impacto

Todas as futuras funcionalidades deverão seguir esta metodologia.

Tasks de desenvolvimento devem sempre possuir referência aos documentos relacionados.

---

# Considerações Finais

O SDD foi escolhido porque o CashPilot possui um domínio sensível e complexo.

A velocidade proporcionada pela IA deve ser acompanhada por especificações claras para garantir qualidade e consistência.