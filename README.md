# Google Forms Lite

A simplified Google Forms clone built as a monorepo with React + Redux Toolkit on the front-end and a GraphQL API on the back-end.

## Tech Stack

| Layer    | Technology       |
| ---      | ---              |
| Frontend | React 19, TypeScript 6, Redux Toolkit + RTK Query |
| Backend  | Node.js, Apollo Server (GraphQL) |
| Monorepo | pnpm workspaces  |
| Bundler  | Vite             |

## Project Structure

```
forms_lite/
├── apps/
│   ├── client/          # React application (port 5173)
│   |   ├── src /
│   │   │   ├── app /          # Global app configuration
│   │   │   ├── components /   # Reusable UI components
│   │   │   ├── features /     # Feature-based logic (Redux slices)
│   │   │   ├── hooks /        # Custom React hooks
│   │   │   ├── pages /        # Application pages
│   │   │   ├── router /       # React Router configuration
│   │   │   ├── services /     # API layer and backend communication
│   │   │   ├── utils /        # Helper functions
│   └── server/          # GraphQL API (port 4000)
└── packages/
    └── shared-types/    # Shared TypeScript interfaces and enums
```

## Prerequisites

- **Node.js** ≥ 18
- **pnpm** ≥ 9 — install via `npm install -g pnpm`

## Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd forms_lite

# 2. Install all dependencies (runs for every workspace)
pnpm install
```

## Running Locally

### Both client and server concurrently (recommended)

```bash
pnpm dev
```

This runs `pnpm dev` in every workspace in parallel. The server starts on **port 4000** and the client on **port 5173**.

## Accessing the Appliation

| URL | Description |
|---|---|
| `http://localhost:5173/` | Home page — list of all forms |
| `http://localhost:5173/forms/new` | Form builder |
| `http://localhost:5173/forms/:id/fill` | Fill out a form |
| `http://localhost:5173/forms/:id/responses` | View submitted responses |
| `http://localhost:4000` | GraphQL playground (Apollo Sandbox) |

## Features

- **Form Builder** — create forms with any mix of Text, Multiple Choice, Checkbox, and Date questions; add/remove questions and options dynamically
- **Form Filler** — renders appropriate inputs per question type; shows success confirmation after submission
- **Responses Viewer** — lists all submissions grouped by response, mapped to question titles
- **Client-side Validation** — required fields, min 2 options for Multiple Choice/Checkbox questions
- **Loading & Error States** — every async operation shows loading indicators and error messages
- **In-memory Store** — the server ships with one sample form and response; data resets on server restart

