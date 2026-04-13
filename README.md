# Finance Dashboard

A full-stack **personal finance dashboard** built with Next.js. Track expenses by category, visualize spending with charts, filter and search transactions, and review simulated AI-style insights—all with a dark, glassmorphism UI.

---

## Features

### Expense management

- **Create, edit, and delete** expenses with title, amount, category, and date
- **Categories:** Food, Transport, Rent, Entertainment
- **Persistent storage** via JSON file (`data/expenses.json`) and REST API routes

### Dashboard & analytics

- **Summary KPIs:** total balance (vs. budget) and current-month spending
- **Filters:** search by title and filter by category; metrics and charts respect the active filters
- **Charts (Chart.js):** pie chart for spending by category, line chart for monthly trend
- **Insights card:** highlights top category and budget status
- **AI Insights (simulated):** rule-based messages—for example, month-over-month spending change and “X% more on [category] this month” when data allows

### User experience

- **App Router** layout with sidebar navigation and header (refresh + last updated)
- **Dark theme** with glass-style cards (backdrop blur, subtle borders, soft shadows)
- **Responsive** main layout; sidebar optimized for larger viewports
- **Empty states** when filters return no expenses

---

## Tech stack

| Layer | Technology |
|--------|------------|
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| UI | [React](https://react.dev/) 19, [Tailwind CSS](https://tailwindcss.com/) 4 |
| Charts | [Chart.js](https://www.chartjs.org/) + [react-chartjs-2](https://react-chartjs-2.js.org/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Linting | ESLint + `eslint-config-next` |

Data is read and written on the server using the filesystem (`data/expenses.json`). No external database is required for local development.

---

## Screenshots

> Add your own captures here after running the app locally or deploying.

| Area | Description |
|------|-------------|
| **Dashboard overview** | Header, KPI cards, filters, insights, AI section, and charts |
| **Expense list** | Recent expenses with edit/delete actions |
| **Add expense** | Form for new or edited entries |

Suggested filenames (place under `docs/screenshots/` or `public/screenshots/`):

```
docs/screenshots/dashboard-overview.png
docs/screenshots/expense-form-and-list.png
```

Example markdown once images exist:

```markdown
![Dashboard overview](./docs/screenshots/dashboard-overview.png)
```

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- npm (or pnpm / yarn / bun)

### Install

```bash
git clone <your-repo-url>
cd finance-dashboard
npm install
```

### Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Project structure (high level)

```
app/
  api/expenses/     # GET, POST; PUT, DELETE by id
  page.tsx          # Server page loads expenses, renders dashboard
  layout.tsx
components/
  dashboard/        # Sidebar, header, charts, filters, forms, AI card, etc.
  finance-dashboard.tsx
data/
  expenses.json     # Seed / persisted expenses
lib/
  expenses-store.ts # File read/write helpers
types/
  expense.ts        # Expense types and categories
```

---

## API overview

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/expenses` | List all expenses |
| `POST` | `/api/expenses` | Create an expense |
| `PUT` | `/api/expenses/[id]` | Update an expense |
| `DELETE` | `/api/expenses/[id]` | Delete an expense |

---

## License

Private / unlicensed unless you add a `LICENSE` file.
