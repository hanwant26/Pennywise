# Pennywise

A calm, local-first expense tracker for everyday spending. Add an expense, group it by category, and review a month at a time. All records stay in the browser's local storage.

## Run it

Requirements: Python 3 for the local web server; Node.js 18+ only if you want to run the tests.

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). No install or build step is needed. Tests run with `node --test`.

## Features

- Add dated expenses with a category and amount in INR
- Review monthly totals and entries
- Remove individual expenses or clear local data after confirmation
- Responsive layout, keyboard labels, and status feedback
- No account, analytics, or network API; data is stored on this device

## Privacy

Expenses are stored under `pennywise.expenses.v1` in this browser's local storage. Clearing site data or switching browsers/devices removes access to those records. The app makes no external network requests.

## Challenge evidence

See [`evidence-pack.md`](evidence-pack.md) for the lifecycle record and remaining submission work.
