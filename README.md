# Expense Tracker

A full-stack MERN web app for recording daily expenses and seeing where the money goes. Built as a practical assessment for the Software Developer Intern role at Frigga Cloud.

## Problem it solves
Students often lose track of small daily spending. This app lets a user record each expense, filter by category or month, and instantly see totals.

## Features
- Add, view, edit and delete expenses
- Categories: Food, Travel, Study, Bills, Other
- Filter by category and by month
- Total spending and a per-category breakdown that update with the filters
- Validation on the server (title, amount, category, date) with clear error messages shown in the UI
- Friendly message if the server cannot be reached

## Technologies
| Layer | Technology |
|---|---|
| Database | MongoDB Atlas with Mongoose |
| Backend | Node.js, Express.js |
| Frontend | React (Vite) |
| Tools | VS Code, Git/GitHub, Code0 (CodeZero) with GitHub Copilot CLI |

## Architecture
```
React (client)  →  Express API (server)  →  MongoDB Atlas
```
```
expense-tracker/
├── client/            React app
│   └── src/           api.js, App.jsx, ExpenseForm.jsx, ExpenseList.jsx, Summary.jsx
├── server/
│   ├── models/        Expense.js (schema and validation)
│   ├── routes/        Expenses.js (API routes)
│   └── server.js      app setup, DB connection, central error handler
└── screenshots/
```
- `api.js` holds every call to the server in one place.
- Routes pass errors to one error handler in `server.js`, which returns 400 for validation errors and invalid IDs, 404 for missing records and 500 for unexpected errors.
- In development, Vite forwards `/api` requests to the Express server.

## Setup and installation
**Requirements:** Node.js 20 or newer, Git, and a free MongoDB Atlas cluster.

1. Clone the repository:
   ```
   git clone [https://github.com/mohinimutkule40-prog/expense-tracker.git]
   cd expense-tracker
   ```
2. Install the backend packages:
   ```
   cd server
   npm install
   ```
3. Create `server/.env` with your own values:
   ```
   MONGO_URI=mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/expensetracker?retryWrites=true&w=majority
   PORT=5000
   ```
   In Atlas, create a database user and allow your IP address under Network Access.
4. Install the frontend packages:
   ```
   cd ../client
   npm install
   ```

## Running the application
Use two terminals.

**Terminal 1, backend** (runs on port 5000):
```
cd server
node server.js
```
**Terminal 2, frontend:**
```
cd client
npm run dev
```
Open http://localhost:5173

## API endpoints
Base path: `/api/expenses`

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Check that the server is running |
| GET | `/api/expenses` | List expenses, newest first. Optional `?category=Food&month=2026-12` |
| GET | `/api/expenses/summary` | Total and per-category totals, with the same filters |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

Expense fields: `title` (required, up to 100 characters), `amount` (required, more than 0), `category` (required; one of Food, Travel, Study, Bills, Other), `date` (required), `note` (optional, up to 300 characters).

## Screenshots
**Expense list and totals**
![Expense list](screenshots/01-expense-list.png)

**Validation error**
![Validation error](screenshots/02-validation-error.png)

**Category filter**
![Category filter](screenshots/03-category-filter.png)

## Testing
I tested the API with PowerShell `Invoke-RestMethod` and the UI manually in the browser.

| Test | Result |
|---|---|
| POST a valid expense, returns 201 and is saved in MongoDB | pass |
| POST with empty title or amount below 0, returns 400 with a message | Pass |
| POST with a title of only spaces, rejected | Pass |
| POST with `category: null`, rejected (see bug below) | Pass |
| POST without a category, saved as "Other" | Pass |
| PUT updates an expense, DELETE removes it | Pass |
| Unknown ID on PUT or DELETE | Pass: returns 404 |
| Summary totals match the list | Pass |
| UI: add, edit, delete | Pass |
| UI: category and month filters | [Pass] |
| UI: validation errors are shown | Pass |

**Bug found and fixed:** a request with `category: null` was saved with an empty category, because Mongoose's `default` only applies when the field is missing. I fixed it by adding `required` to the field in `Expense.js` and re-ran the test.

## Known limitations
- No user accounts: all expenses are shared in one list
- No pagination, so a very long list will load all at once
- No automated test suite; testing was manual
- Amounts are in rupees only, with no currency selection
- Tested on Windows with Node.js and MongoDB Atlas only

## AI development experience: Code0
I used Code0 (the CodeZero extension), with GitHub Copilot CLI as the coding agent, on these tasks:

**1. Understanding the API routes**
- *Asked:* to explain `server/routes/Expenses.js` step by step.
- *How it helped:* it described the filter helper, the five routes and the error flow.
- *What I verified:* I compared each point with the code and tested every endpoint myself.
- *Outcome:* I could explain the request flow from React to MongoDB.

**2. Reviewing validation in the model**
- *Asked:* whether the validations in `Expense.js` were enough.
- *How it helped:* it listed possible gaps.
- *What I verified:* I tested each claim. Its claim about whitespace-only titles was wrong, because Mongoose already trims the title before validating. Its claim about `null` categories was right.
- *Outcome:* I fixed the null-category bug and confirmed it with a second test.

**3. Drafting API documentation**
- *Asked:* for an API endpoints section for the README.
- *How it helped:* it produced a first draft of the endpoint list.
- *What I verified:* I checked every endpoint, filter and field against the routes and the model.
- *Outcome:* the final README documents the endpoints accurately.

[Add 1 or 2 more tasks here if you use Code0 further, for example reviewing error handling or suggesting test cases.]

## Author
Mohini Mutkule 

