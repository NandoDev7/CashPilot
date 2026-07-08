# Estratégia de Testes

## Objetivo

Este documento define a estratégia de testes do CashPilot.

O objetivo é garantir que o sistema seja confiável, previsível e mantenha o comportamento esperado durante sua evolução.

Os testes devem validar principalmente as regras de negócio, pois elas representam o núcleo do produto.

---

# Princípios

A estratégia de testes deve seguir os seguintes princípios:

- testar comportamento, não implementação;
- priorizar regras de negócio;
- manter testes rápidos;
- evitar dependência desnecessária de serviços externos;
- garantir confiança para evolução do sistema.

---

# Tipos de Testes

O CashPilot utilizará diferentes níveis de testes.

---

# Testes Unitários

## Objetivo

Validar pequenas partes isoladas do sistema.

Devem ser utilizados principalmente para:

- Financial Engine;
- entidades;
- regras de negócio;
- cálculos financeiros;
- validações.

---

## Exemplos

Validar cálculo de:

- fluxo de caixa;
- parcelas;
- comprometimento mensal;
- projeções futuras.

Exemplo:

Entrada:

```
Renda mensal: R$ 5.000

Parcelas existentes: R$ 1.000
```

Resultado esperado:

```
Comprometimento: 20%
```

---

# Testes de Domínio

## Objetivo

Garantir que as regras financeiras sejam respeitadas.

Devem validar:

- impossibilidade de valores negativos;
- confirmação antes de atualização;
- simulações sem alteração permanente;
- consistência do Perfil Financeiro.

---

# Testes de Integração

## Objetivo

Validar comunicação entre componentes.

Exemplos:

- API + Application Layer;
- Application Layer + Repositories;
- Database + Repositories.

---

# Testes da API

Devem validar:

- status HTTP;
- formato de resposta;
- autenticação;
- autorização;
- validação de entrada.

---

# Testes Conversacionais

## Objetivo

Garantir que a IA conduza conversas corretamente.

Devem validar:

- identificação de intenção;
- extração de informações;
- solicitação de dados ausentes;
- confirmação de alterações;
- respostas explicativas.

---

## Exemplos

Mensagem:

> Comprei um celular de R$ 3.000 em 12 vezes.

Esperado:

Sistema identifica:

- compra parcelada;
- valor;
- quantidade de parcelas.

---

Mensagem:

> Posso comprar um carro?

Esperado:

Sistema solicita informações necessárias.

---

# Testes do AI Interpreter

A IA deve ser testada apenas pela sua responsabilidade.

Devem ser avaliados:

- entendimento da mensagem;
- qualidade da extração;
- classificação de intenção.

Não deve ser testado através dela:

- cálculos financeiros;
- regras de negócio.

---

# Testes do Financial Engine

O Financial Engine deve possuir alta cobertura.

Todos os cenários críticos devem ser testados.

Exemplos:

- compra à vista;
- compra parcelada;
- compra com juros;
- aumento de renda;
- redução de renda;
- múltiplos compromissos;
- ausência de informações.

---

# Testes de Regressão

Sempre que uma funcionalidade for alterada, testes existentes devem continuar passando.

Nenhuma nova implementação deve quebrar comportamentos já definidos.

---

# Testes de Segurança

Devem validar que o sistema nunca:

- armazena senhas bancárias;
- armazena CVV;
- expõe dados de usuários;
- permite acesso entre perfis diferentes.

---

# Testes de Performance

Devem avaliar:

- tempo de resposta;
- consultas ao banco;
- processamento de simulações.

---

# Estratégia por Camada

```
                Testes E2E

                    ↓

            Testes de Integração

                    ↓

             Testes de Domínio

                    ↓

            Testes Unitários
```

Quanto mais próximo do domínio, maior deve ser a cobertura.

---

# Critérios de Aceitação

Uma funcionalidade somente poderá ser considerada concluída quando:

- possuir testes adequados;
- respeitar requisitos relacionados;
- respeitar regras de negócio;
- não quebrar funcionalidades existentes.

---

# Ferramentas

Ferramentas sugeridas:

## Testes

- Vitest

## API

- Supertest

## Banco

- Banco de teste isolado

---

# Dados de Teste

Dados utilizados em testes devem:

- ser fictícios;
- não conter informações reais;
- representar diferentes cenários financeiros.

---

# Testes e Inteligência Artificial

A IA não deve ser utilizada como única validação de funcionamento.

Toda decisão financeira deve possuir validação através de código e testes automatizados.

---

# Considerações Finais

A estratégia de testes do CashPilot existe para garantir que o sistema continue confiável mesmo com a evolução do produto.

A inteligência artificial será responsável pela comunicação e interpretação.

A confiabilidade financeira será garantida pelas regras implementadas e protegidas por testes.