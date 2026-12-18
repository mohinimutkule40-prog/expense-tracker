# Expense Tracker

## API Endpoints

The API runs on the Express server. Expense routes are mounted at `/api/expenses`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check whether the server is running. |
| `GET` | `/api/expenses` | Return all expenses, newest first. |
| `GET` | `/api/expenses/summary` | Return the overall and per-category totals. |
| `POST` | `/api/expenses` | Create a new expense. |
| `PUT` | `/api/expenses/:id` | Update an expense by ID. |
| `DELETE` | `/api/expenses/:id` | Delete an expense by ID. |

### Expense query parameters

The list and summary endpoints accept these optional query parameters:

| Parameter | Example | Description |
| --- | --- | --- |
| `category` | `?category=Food` | Filter by category. |
| `month` | `?month=2026-12` | Filter by a month in `YYYY-MM` format. |

Examples:

```text
GET /api/expenses?category=Food
GET /api/expenses?month=2026-12
GET /api/expenses/summary?category=Travel&month=2026-12
```

### Expense object

```json
{
  "title": "Lunch",
  "amount": 12.50,
  "category": "Food",
  "date": "2026-12-18",
  "note": "Team lunch"
}
```

Supported categories are `Food`, `Travel`, `Study`, `Bills`, and `Other`. `title`, `amount`, and `date` are required. `category` defaults to `Other`, and `note` is optional.
