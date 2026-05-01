# FinTrack — Smart Expense Tracker

A fully responsive, multi-page Smart Expense Tracker built with pure HTML, CSS, and Vanilla JavaScript. No backend, no framework — just clean frontend code.

---

## How to Run

1. Extract the zip file
2. Open `login.html` in any modern browser (Chrome, Firefox, Edge)
3. Click **"Try with Demo Account"** to instantly explore with pre-loaded data
4. Or sign up with your own account

> No server required. All data is stored in your browser's `localStorage`.

---

## Pages & Features

| Page | File | Description |
|------|------|-------------|
| Login | `login.html` | Authentication with form validation |
| Sign Up | `signup.html` | New account creation |
| Dashboard | `index.html` | Overview: stats, charts, AI advisor, budget summary |
| Income & EMI | `income.html` | Fixed/variable income, EMI inputs, loan table |
| Monthly Expenses | `expenses.html` | 12 expense categories with auto-sum |
| Monthly Wants | `wants.html` | Discretionary spending + keyword categorizer |
| Budget (50-40-10) | `budget.html` | Progress bars + comparison chart |
| Savings Goal | `savings.html` | Financial statement + goal planner with timeline |
| Debt Manager | `debt.html` | Loan breakdown + payoff projection chart |
| Pay Later | `paylater.html` | Scheduled payments with setTimeout reminders |
| Statements | `statements.html` | File upload with 24-hr reminder simulation |

---

## Features Implemented

- **F-3** Sponsor Reward System — detects highest contributor category and awards a badge
- **F-4** Category-Based Spending — keyword auto-detection engine
- **F-5** Mood-Based UI — theme switches between Green (stable), Orange (pending), Red (overspending)
- **F-6** AI Suggestion Module — JS-powered financial analysis and tips
- **F-7** Pay Later with setTimeout — simulated email reminders
- **F-8** Auto Category Detection — keyword matching for expense categorization
- **F-9** Charts — Line, Doughnut, Bar, and Area charts via Chart.js

---

## Project Structure

```
smart-expense-tracker/
├── login.html
├── signup.html
├── index.html          ← Dashboard
├── income.html
├── expenses.html
├── wants.html
├── budget.html
├── savings.html
├── debt.html
├── paylater.html
├── statements.html
│
├── css/
│   └── style.css       ← All styles (Lato + Verdana + Consolas)
│
└── js/
    ├── data.js         ← Shared data utilities & calculations
    ├── auth.js         ← Login / Signup / Logout
    ├── layout.js       ← Sidebar + Topbar injection
    ├── mood-ui.js      ← Dynamic theme switching
    ├── ai.js           ← AI suggestions + Sponsor badge
    └── charts.js       ← All Chart.js renderers
```

---

## Font Usage

| Usage | Font |
|-------|------|
| Headings (H1–H4) | Lato |
| Body Text | Verdana |
| AI Suggestions / Formulas | Consolas |

---

## Budget Rule

```
50% Income → Savings
40% Income → Monthly Expenses
10% Income → Monthly Wants
```

---

## Data Storage

- All data stored in `localStorage` (no backend needed)
- User accounts, expense data, loans, goals, and pay-later items all persisted per user
- Multiple user accounts supported on the same browser

---

## Future Improvements

- Export data to CSV / PDF
- Dark mode toggle
- Real email notifications via EmailJS
- Multi-currency support
- Progressive Web App (PWA) with offline support
- Cloud sync via Firebase
