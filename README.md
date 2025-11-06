# Cleeng Front-end Intern Tech Task

This is a React + TypeScript app for managing user subscriptions. App uses mock API and implements clean state management and styling best practices.

## How to run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the app for development:
   ```bash
   npm run dev
   ```
   App will be at http://localhost:5173 or whatever Vite prints.

## How to test

Run all unit tests:
```bash
npm run test
```

## Code structure
- **React + Redux Toolkit** for client state and async logic.
- **Feature-Sliced Design (lite FSD)** — used to organize code by business features.
- **Styled-components** — all UI uses styled-components, no inline styles.
- **All public APIs** — exposed only via feature or shared `index.ts` files for clean imports.

---
