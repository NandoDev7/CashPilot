# 💰 CashPilot

> AI-powered financial copilot for WhatsApp.

CashPilot is a personal finance assistant that helps users track income, expenses, credit card installments, future cash flow, and make smarter financial decisions through natural language conversations.

Instead of only showing what happened in the past, CashPilot focuses on helping users understand the financial impact of their future decisions.

---

## 🚀 Vision

Most finance apps answer questions like:

- How much did I spend?
- What is my current balance?

CashPilot goes further and answers questions like:

- Can I afford this purchase?
- What will happen if I buy this product in installments?
- Which credit card should I use?
- How much money will I have available next month?
- Can I buy an iPhone without compromising my budget?
- How would my finances change if my income increases?

The goal is to become an AI financial copilot that assists users in making better financial decisions.

---

## ✨ Features

### Current Scope

- Income registration
- Expense registration
- Credit card management
- Installment tracking
- Future cash flow calculation
- Financial commitment analysis

### Planned Features

- WhatsApp integration
- Natural language understanding with AI
- Purchase simulations
- Financial health score
- Personalized financial recommendations
- Variable income forecasting
- Multiple income source management
- Savings goal tracking
- Future financial projections

---

## 💬 Example Conversations

### Registering an expense

**User**

```text
Spent R$50 on lunch
```

**CashPilot**

```text
Expense recorded successfully.

Category: Food
Amount: R$50
```

### Registering an installment purchase

**User**

```text
Bought a monitor for R$1,200 in 10 installments using Nubank
```

**CashPilot**

```text
Purchase recorded successfully.

Monthly installment: R$120
Remaining installments: 10
```

### Purchase simulation

**User**

```text
Can I buy a R$7,000 iPhone in 12 installments?
```

**CashPilot**

```text
Monthly installment: R$583

Current monthly commitments: R$850
Projected monthly commitments: R$1,433

Recommendation:
Proceed with caution.
```

### Financial guidance

**User**

```text
I need to pay R$600 to repair my friend's phone. What is the best payment strategy?
```

**CashPilot**

```text
Based on your current financial situation:

- Paying in full would consume 70% of your available monthly cash flow.
- Paying in 3 installments would have a lower impact.
- Avoid financing options with high interest rates.

Recommended option:
3 monthly installments.
```

---

## 🏗️ Architecture

```text
WhatsApp
    ↓
Baileys
    ↓
API
    ↓
AI Interpreter
    ↓
Financial Engine
    ↓
SQLite Database
    ↓
Response Generator
```

---

## 🧠 AI Responsibilities

The AI is responsible for:

- Understanding user messages
- Extracting financial information
- Identifying user intent
- Categorizing expenses and income
- Generating contextual recommendations

The AI is **not responsible for financial calculations**.

All calculations, projections, simulations, and financial rules are handled by the application itself to ensure accuracy and consistency.

---

## 🛠️ Tech Stack

### Backend

- Node.js
- TypeScript
- Express

### Database

- SQLite
- Prisma ORM

### AI

- Ollama
- Qwen 3

### Messaging

- Baileys (WhatsApp Web API)

### Testing

- Vitest

---

## 📋 Roadmap

### Phase 1 — Financial Core

- [ ] Income registration
- [ ] Expense registration
- [ ] Installment tracking
- [ ] Credit card management
- [ ] Financial summaries

### Phase 2 — WhatsApp Integration

- [ ] WhatsApp connection
- [ ] Message processing
- [ ] User interaction flows

### Phase 3 — AI Integration

- [ ] Natural language understanding
- [ ] Intent detection
- [ ] Expense categorization

### Phase 4 — Financial Intelligence

- [ ] Purchase simulations
- [ ] Cash flow projections
- [ ] Financial health score
- [ ] Smart recommendations

### Phase 5 — Advanced Features

- [ ] Multiple income sources
- [ ] Variable income forecasting
- [ ] Goal tracking
- [ ] Financial timeline
- [ ] Personalized financial insights

---

## 🎯 Project Goals

CashPilot aims to help users:

- Understand their spending habits
- Manage multiple credit cards
- Track installment purchases
- Forecast future cash flow
- Make safer financial decisions
- Reduce financial stress
- Improve long-term financial planning

---

## 🔒 Privacy

CashPilot is designed to work without storing sensitive banking information such as:

- Credit card numbers
- Security codes (CVV)
- Banking passwords
- Authentication credentials

Users only provide the financial information necessary for analysis and recommendations.

---

## 📌 Current Status

This project is currently in the planning and architecture phase.

The first milestone is to build the Financial Core capable of:

- Recording income
- Recording expenses
- Tracking installments
- Calculating future commitments
- Answering basic financial questions

before introducing AI-powered recommendations.

---

## 📜 License

MIT License

---

## 🌟 Future Vision

CashPilot is more than an expense tracker.

The long-term vision is to create a personal financial copilot capable of understanding a user's financial reality, projecting future scenarios, and helping them make smarter decisions before committing their money.
