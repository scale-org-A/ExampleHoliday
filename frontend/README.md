# Enterprise CRM - Frontend Portal

This React application represents the client-side portal for ABC Technology's **Enterprise CRM** system, optimized for development within **Visual Studio Code**.

---

## 🛠 Tech Stack

- **Framework**: React 18+ (Vite)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (v6)
- **State Management**: Zustand
- **API Client**: Axios
- **Form Handling**: React Hook Form
- **Data Validation**: Zod
- **Async Queries**: TanStack React Query (v5)
- **Icons**: Lucide React
- **Linter & Formatter**: ESLint & Prettier

---

## 🚀 Quick Start Guide

### 1. Open the project in Visual Studio Code

Make sure to open VS Code directly in the `frontend` subdirectory:

```bash
code "c:/Users/HP/OneDrive/Tài liệu/Máy tính/Example project/frontend"
```

### 2. Install VS Code recommended extensions

When you open this folder, VS Code will prompt you to install the recommended workspace extensions:
- **ESLint** (`dbaeumer.vscode-eslint`)
- **Prettier - Code formatter** (`esbenp.prettier-vscode`)
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)

### 3. Install NPM dependencies

Run the following command in the VS Code terminal to fetch packages:

```bash
npm install
```

### 4. Start the Local Development Server

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 5. Build for Production

Compile TypeScript and bundle resources:

```bash
npm run build
```

This outputs static build assets to the `dist/` directory.

### 6. Code Style & Linters

Verify format issues and run ESLint checks:

```bash
# Run ESLint validation
npm run lint
```

---

## 📂 Directory Layout

```text
frontend/
├── .vscode/               # VS Code workspace presets
│   ├── settings.json      # Format on save triggers
│   └── extensions.json    # Recommended plugins
├── public/                # Static assets
└── src/
    ├── assets/            # Tailwind base and styles
    ├── components/        # Reusable UI elements
    ├── layouts/           # Page structural grids (MainLayout with Role-based sidebar)
    ├── pages/             # Business modules pages (Login, Kanban, Customer list, etc.)
    ├── routes/            # Route guarding policies (AppRoutes.tsx)
    ├── services/          # HTTP Axios connectors (api.ts & services.ts)
    ├── stores/            # Zustand global stores (authStore.ts)
    └── types/             # Type-safe model models (index.ts)
```

---

## 🔌 Connecting to Backend REST APIs

The Axios network connector in `src/services/api.ts` targets the base prefix `/api/v1`. During the integration phase, Vite's proxy config inside `vite.config.ts` can be adjusted to forward requests to the Spring Boot application running on `http://localhost:8080`.
