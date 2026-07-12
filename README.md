# 💰 دفتر الحسابات الشهري | Monthly Money Tracker

A bilingual (Arabic/English) personal finance dashboard built for Egyptian users. Track expenses, income, bank accounts, installments, investments, financial goals, and get smart notifications — all in one place, all in EGP.

---

## ✨ Features

- **Bilingual UI** — full Arabic (RTL) / English (LTR) toggle, including number formatting and month names
- **Income tracking** — recurring and one-time income sources
- **Expense tracking** — categorized, with payment method (Cash / Debit / Credit / Bank Transfer / Digital Wallet), search & filters
- **Per-month editable budgets** — each category can have a different budget every month
- **Bank accounts** — unlimited accounts, auto-updated balances when you log a bank-paid expense
- **Cash balance** — tracked separately from bank balances
- **Recurring expenses** — auto-generated into every applicable month
- **Installments & debts** — loans, credit cards, installment plans, personal loans, with payment tracking
- **Investments** — savings certificates, deposits, stocks, real estate, gold, with automatic return calculations
- **Financial goals** — target amounts, priorities, progress bars, estimated completion dates, direct savings allocation
- **Net worth dashboard** — cash + investments − debts, updated in real time
- **Smart notifications** — budget overruns, low bank balances, goal milestones, savings-rate alerts
- **Yearly analytics** — averages, highs, trends, category ranking, net worth growth chart
- **Professional PDF reports** — print-ready, branded financial report
- **Backup & restore** — export/import all data as a versioned JSON file
- **First-time onboarding wizard** — guided setup for new users
- **Persistent storage** — everything is saved automatically to your browser's `localStorage`

---

## 🛠 Tech Stack

- **React 18** (functional components + hooks)
- **Vite 5** (build tool & dev server)
- **Recharts** (charts: pie, bar, line, area)
- Plain CSS-in-JS (no external UI framework) — Cairo / IBM Plex Sans Arabic / Sora / Inter fonts via Google Fonts

---

## 📋 Prerequisites

- **Node.js** version 18 or higher — [download here](https://nodejs.org)
- **npm** (comes bundled with Node.js)

Check your versions:
```bash
node -v
npm -v
```

---

## 🚀 Getting Started

### 1. Extract the ZIP

Unzip this archive to a folder of your choice, e.g. `budget-tracker`.

### 2. Install dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This installs React, Vite, and Recharts (defined in `package.json`).

### 3. Run the development server

```bash
npm run dev
```

This starts a local dev server, typically at:

```
http://localhost:5173
```

Open that URL in your browser. The app supports hot-reload — any code changes refresh instantly.

### 4. Build for production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 5. Preview the production build locally (optional)

```bash
npm run preview
```

---

## 🌐 Deploying

The `dist/` folder produced by `npm run build` is a fully static site. You can deploy it to any static host:

- **Netlify** — drag and drop the `dist/` folder at [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — `vercel deploy` (or connect the repo)
- **GitHub Pages**, **Cloudflare Pages**, or any static file server

No backend/server is required — all data is stored locally in the user's browser.

---

## 📁 Project Structure

```
budget-tracker/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── .gitignore
├── README.md
└── src/
    ├── main.jsx             # React entry point
    ├── index.css            # Base global styles
    └── App.jsx               # Main application component (all features)
```

---

## 💾 Data Storage & Backup

All app data (expenses, income, banks, goals, etc.) is saved automatically to your browser's `localStorage` under the key `budget_v6`. This means:

- Your data persists across page reloads and browser restarts.
- Data is **local to your browser and device** — it is not synced anywhere.
- Clearing your browser data/cache will erase it.

**To back up or transfer your data:** use the in-app **💾 Backup** button in the header to export a JSON file, and the same panel to import it back (on this device or another).

---

## 🖨 PDF Reports

Click the **🖨 PDF** button in the header to generate a professional, print-ready financial report for the currently selected month. It opens in a new browser tab — use your browser's "Save as PDF" option in the print dialog to save it as a file.

---

## 🧩 Troubleshooting

| Issue | Fix |
|---|---|
| `npm install` fails | Make sure Node.js ≥ 18 is installed (`node -v`) |
| Port 5173 already in use | Stop other dev servers, or edit the `port` in `vite.config.js` |
| Blank page after build | Check the browser console for errors; ensure `dist/index.html` references correct asset paths |
| Arabic fonts not loading | Requires an internet connection (fonts load from Google Fonts CDN) |

---

## 📄 License

This project was generated for personal/private use. Adapt and use freely.
