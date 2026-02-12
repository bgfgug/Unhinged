# 🧪 Laboratory Information System (LIS) – Frontend

A modern, production-ready **Laboratory Information System** frontend built with React, TypeScript, and Vite. This application manages the complete laboratory workflow — from order creation to report release — with real-time mock data powered by [MSW (Mock Service Worker)](https://mswjs.io/).

> **No backend required!** The app runs fully out-of-the-box with MSW intercepting all API calls and returning realistic, deterministic mock data.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Clone & Install](#clone--install)
  - [Run the App](#run-the-app)
  - [Build for Production](#build-for-production)
- [Project Structure](#-project-structure)
- [Pages Overview](#-pages-overview)
- [Mock Data (MSW)](#-mock-data-msw)
  - [How It Works](#how-it-works)
  - [Mock Database](#mock-database)
  - [Resetting Mock Data](#resetting-mock-data)
- [Connecting to a Real Backend](#-connecting-to-a-real-backend)
  - [API Contract](#api-contract)
  - [Environment Configuration](#environment-configuration)
  - [Disabling MSW](#disabling-msw)
  - [Authentication](#authentication)
- [Role-Based Access Control](#-role-based-access-control)
- [State Management](#-state-management)
- [Available Scripts](#-available-scripts)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| Feature                | Description                                                                      |
| ---------------------- | -------------------------------------------------------------------------------- |
| **Dashboard**          | Real-time stats, critical alerts, sample queues, and 7-day workload chart        |
| **Order Management**   | Create, view, filter, and cancel lab orders with form validation (Zod)           |
| **Sample Tracking**    | Barcode scanning, visual lifecycle timeline, optimistic status transitions       |
| **Result Entry**       | Parameter-level data entry, critical value highlighting, 5-second draft autosave |
| **Report Workflow**    | Verify → Release pipeline with PDF download simulation                           |
| **Test Catalog**       | Full CRUD for lab tests and categories                                           |
| **Role Switching**     | Instantly switch between 4 user roles to see different permission levels         |
| **Dark/Light Theme**   | System-aware theme with manual toggle                                            |
| **Keyboard Shortcuts** | `Ctrl+N` to create a new order from anywhere                                     |
| **Responsive Design**  | Mobile-friendly sidebar with hamburger menu                                      |

---

## 🛠 Tech Stack

| Category         | Technology                                   |
| ---------------- | -------------------------------------------- |
| **Framework**    | React 18                                     |
| **Language**     | TypeScript 5                                 |
| **Build Tool**   | Vite 6                                       |
| **Styling**      | TailwindCSS 3 + shadcn/ui (Radix primitives) |
| **Routing**      | React Router 6 (lazy-loaded routes)          |
| **Server State** | TanStack Query v5                            |
| **Client State** | Zustand 4                                    |
| **Tables**       | TanStack Table v8                            |
| **Forms**        | React Hook Form 7 + Zod 3                    |
| **HTTP Client**  | Axios                                        |
| **Charts**       | Recharts                                     |
| **Icons**        | Lucide React                                 |
| **Dates**        | date-fns                                     |
| **Toasts**       | Sonner                                       |
| **API Mocking**  | MSW 2 + Faker.js                             |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed on your machine:

- **Node.js** ≥ 18.x — [Download](https://nodejs.org/)
- **npm** ≥ 9.x (comes with Node.js)
- **Git** — [Download](https://git-scm.com/)

### Clone & Install

```bash
# 1. Clone the repository
git clone https://github.com/bgfgug/Unhinged.git

# 2. Navigate into the project directory
cd Unhinged

# 3. Install dependencies
npm install

# 4. Initialize MSW service worker (first time only)
npx msw init public --save
```

### Run the App

```bash
npm run dev
```

The app will start at **http://localhost:5173/**. MSW automatically intercepts all API calls — no backend needed!

### Build for Production

```bash
# Type-check and build
npm run build

# Preview the production build locally
npm run preview
```

---

## 📁 Project Structure

```
src/
├── app/                          # Application shell
│   ├── App.tsx                   # Root component (providers + router)
│   ├── main.tsx                  # Entry point (MSW init + React render)
│   ├── providers/                # React context providers
│   │   ├── AuthProvider.tsx      # Authentication context
│   │   ├── QueryProvider.tsx     # TanStack Query client
│   │   └── ThemeProvider.tsx     # Dark/light theme
│   └── routes/                   # Route definitions
│       └── index.tsx             # Lazy-loaded route config
│
├── features/laboratory/          # Feature module (domain-driven)
│   ├── api/                      # API functions + query keys
│   │   ├── orders.ts
│   │   ├── samples.ts
│   │   ├── results.ts
│   │   ├── reports.ts
│   │   ├── tests.ts
│   │   ├── dashboard.ts
│   │   └── audit.ts
│   ├── components/
│   │   └── layout/
│   │       └── LabLayout.tsx     # Sidebar + main content layout
│   ├── hooks/                    # Custom React hooks
│   │   ├── useOrders.ts
│   │   ├── useSamples.ts
│   │   ├── useResults.ts
│   │   ├── useReports.ts
│   │   ├── useTests.ts
│   │   └── useDashboard.ts
│   ├── pages/                    # Page components
│   │   ├── DashboardPage.tsx
│   │   ├── OrdersPage.tsx
│   │   ├── SamplesPage.tsx
│   │   ├── ResultsPage.tsx
│   │   ├── ReportsPage.tsx
│   │   └── TestManagementPage.tsx
│   ├── store/                    # Zustand stores (client state)
│   │   ├── filtersStore.ts
│   │   ├── selectionStore.ts
│   │   ├── modalStore.ts
│   │   ├── draftResultsStore.ts
│   │   ├── barcodeStore.ts
│   │   └── preferencesStore.ts
│   └── types/                    # TypeScript interfaces
│       ├── order.types.ts
│       ├── sample.types.ts
│       ├── result.types.ts
│       ├── report.types.ts
│       └── test.types.ts
│
├── mocks/                        # MSW mock layer
│   ├── browser.ts                # MSW browser worker setup
│   ├── handlers/                 # Request handlers (one per domain)
│   │   ├── orders.ts
│   │   ├── samples.ts
│   │   ├── results.ts
│   │   ├── reports.ts
│   │   ├── tests.ts
│   │   ├── dashboard.ts
│   │   └── audit.ts
│   └── data/
│       └── database.ts           # In-memory mock database (Faker seeded)
│
├── shared/                       # Shared utilities & components
│   ├── components/
│   │   ├── ui/                   # shadcn/ui primitives
│   │   └── custom/               # Project-specific components
│   │       ├── DataTable/        # Generic data table
│   │       ├── StatusBadge.tsx
│   │       ├── PageHeader.tsx
│   │       ├── SectionCard.tsx
│   │       ├── ConfirmDialog.tsx
│   │       ├── LoadingSkeleton.tsx
│   │       ├── ErrorState.tsx
│   │       └── EmptyState.tsx
│   ├── lib/                      # Utility libraries
│   │   ├── apiClient.ts          # Axios instance + interceptors
│   │   ├── auth.ts               # Auth hooks + permission matrix
│   │   ├── queryClient.ts        # TanStack Query config
│   │   └── utils.ts              # cn() helper
│   └── types/
│       └── index.ts              # Shared TypeScript types
│
├── index.css                     # Global styles + Tailwind + theme vars
└── env.d.ts                      # Vite env type augmentation
```

---

## 📄 Pages Overview

### 1. Dashboard (`/lab`)

- **Stats cards**: Orders today, pending samples, pending verifications, critical results
- **Critical alerts**: Unacknowledged critical values with one-click acknowledge
- **Sample queue**: Recent samples with status badges
- **Workload chart**: 7-day bar chart showing orders vs completions

### 2. Orders (`/lab/orders`)

- **Data table**: Sortable, paginated, searchable orders list
- **Create order**: Dialog with form validation (patient, doctor, tests, priority, notes)
- **Status filtering**: Filter by order status and priority
- **Cancel action**: Cancel pending orders with confirmation

### 3. Samples (`/lab/samples`)

- **Barcode scanner**: Simulated barcode input for quick sample lookup
- **Lifecycle timeline**: Visual stepper showing sample progression
- **Status transitions**: Collect → Receive → Process → Complete (optimistic UI)
- **Reject action**: Reject samples with a reason

### 4. Results (`/lab/results`)

- **Tabbed view**: All Results / Critical Results
- **Parameter entry**: Enter values for each test parameter with unit display
- **Critical highlighting**: Red borders and alerts for out-of-critical-range values
- **Draft autosave**: Unsaved entries auto-persist to `sessionStorage` every 5 seconds
- **Verification**: Mark results as verified

### 5. Reports (`/lab/reports`)

- **Workflow pipeline**: Verified → Released status progression
- **Filters**: Search and filter by report status
- **PDF download**: Simulated PDF download action
- **Batch actions**: Verify or release individual reports

### 6. Test Management (`/lab/tests`)

- **Tests tab**: Full CRUD with create/edit/delete dialogs
- **Categories tab**: Category cards with test counts
- **Search & filter**: Filter by category or active/inactive status

---

## 🎭 Mock Data (MSW)

### How It Works

The application uses **[Mock Service Worker (MSW)](https://mswjs.io/)** to intercept HTTP requests at the network level and return mock responses. This means:

1. **All API calls go through `axios`** as if hitting a real server
2. **MSW intercepts** the requests in the browser's service worker
3. **Mock handlers** generate responses from an in-memory database
4. **The UI behaves identically** to how it would with a real backend

```
React Component → useQuery hook → axios GET /api/lab/orders → MSW intercepts → Mock Handler → Response
```

### Mock Database

The mock database lives in `src/mocks/data/database.ts` and contains:

| Entity          | Count | Notes                                                             |
| --------------- | ----- | ----------------------------------------------------------------- |
| Test Categories | 5     | Hematology, Biochemistry, Microbiology, Immunology, Endocrinology |
| Lab Tests       | 14    | With parameters, reference ranges, and critical values            |
| Patients        | 30    | Generated with Faker (seeded for consistency)                     |
| Doctors         | 5     | Named doctors                                                     |
| Orders          | 50    | Spread across all statuses                                        |
| Samples         | ~100  | Generated from orders                                             |
| Results         | ~30   | With parameter values and critical flags                          |
| Reports         | ~15   | Verified and released reports                                     |
| Audit Entries   | 100   | Activity log                                                      |

**Deterministic data**: `faker.seed(42)` ensures the same data is generated every time.

### Resetting Mock Data

Click the **"Reset Data"** button in the sidebar footer to restore all mock data to its initial state. This is useful when testing workflows that modify data (e.g., creating orders, changing sample statuses).

### MSW Handlers

Each domain has its own handler file in `src/mocks/handlers/`:

| Handler        | Endpoints                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orders.ts`    | `GET /api/lab/orders`, `GET /api/lab/orders/:id`, `POST /api/lab/orders`, `PATCH /api/lab/orders/:id/cancel`                                                                     |
| `samples.ts`   | `GET /api/lab/samples`, `GET /:id`, `GET /by-barcode/:barcode`, `PATCH /collect`, `PATCH /receive`, `PATCH /process`, `PATCH /reject`, `PATCH /status`, `POST /generate-barcode` |
| `results.ts`   | `GET /api/lab/results`, `GET /:id`, `POST /enter`, `PATCH /:id/verify`, `POST /critical/:id/acknowledge`                                                                         |
| `reports.ts`   | `GET /api/lab/reports`, `PATCH /:id/verify`, `PATCH /:id/release`, `GET /:id/pdf`                                                                                                |
| `tests.ts`     | `GET /api/lab/tests`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`, `GET /categories`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id`                      |
| `dashboard.ts` | `GET /api/lab/dashboard/stats`, `GET /workload`                                                                                                                                  |
| `audit.ts`     | `GET /api/lab/audit`                                                                                                                                                             |

---

## 🔌 Connecting to a Real Backend

The frontend is designed to switch seamlessly from mock data to a real API server. Here's how:

### API Contract

Your backend must implement the same REST endpoints listed in the [MSW Handlers](#msw-handlers) section above. The expected request/response shapes are defined in `src/features/laboratory/types/`.

### Environment Configuration

Create a `.env` file (or modify the existing one):

```env
# Development with MSW (default)
VITE_API_BASE_URL=/api

# Production pointing to your real API server
VITE_API_BASE_URL=https://your-api-server.com/api
```

The base URL is consumed in `src/shared/lib/apiClient.ts`:

```typescript
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
});
```

### Disabling MSW

MSW only runs in **development mode** (`import.meta.env.DEV`). In production builds, it is automatically excluded:

```typescript
// src/app/main.tsx
async function enableMocking() {
  if (import.meta.env.DEV) {
    // ← Only in dev
    const { worker } = await import("@/mocks/browser");
    return worker.start({ onUnhandledRequest: "bypass" });
  }
}
```

**To fully disable MSW even in dev mode**, you can:

1. Remove or comment out the `enableMocking()` call in `main.tsx`
2. Or set up a Vite proxy to forward `/api` calls to your real server:

```typescript
// vite.config.ts
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:4000", // Your real API server
        changeOrigin: true,
      },
    },
  },
});
```

> The proxy is already configured in `vite.config.ts` pointing to `http://localhost:4000`. Just disable MSW and start your backend!

### Authentication

The API client automatically attaches JWT tokens from `localStorage`:

```typescript
// Stored when user logs in
localStorage.setItem("auth_token", "your-jwt-token");

// Automatically attached to every request
config.headers.Authorization = `Bearer ${token}`;
```

For the mock version, authentication is simulated via the role switcher. In production, implement a real login flow that stores the JWT token.

---

## 🔐 Role-Based Access Control

The app supports 4 user roles with different permission levels:

| Permission        | Admin | Pathologist | Technician | Reception |
| ----------------- | :---: | :---------: | :--------: | :-------: |
| `dashboard:view`  |  ✅   |     ✅      |     ✅     |    ✅     |
| `orders:view`     |  ✅   |     ✅      |     ✅     |    ✅     |
| `orders:create`   |  ✅   |     ❌      |     ❌     |    ✅     |
| `orders:cancel`   |  ✅   |     ❌      |     ❌     |    ✅     |
| `samples:view`    |  ✅   |     ✅      |     ✅     |    ✅     |
| `samples:collect` |  ✅   |     ❌      |     ✅     |    ✅     |
| `samples:receive` |  ✅   |     ❌      |     ✅     |    ❌     |
| `samples:process` |  ✅   |     ❌      |     ✅     |    ❌     |
| `results:view`    |  ✅   |     ✅      |     ✅     |    ❌     |
| `results:enter`   |  ✅   |     ❌      |     ✅     |    ❌     |
| `results:verify`  |  ✅   |     ✅      |     ❌     |    ❌     |
| `reports:view`    |  ✅   |     ✅      |     ✅     |    ✅     |
| `reports:verify`  |  ✅   |     ✅      |     ❌     |    ❌     |
| `reports:release` |  ✅   |     ✅      |     ❌     |    ❌     |
| `tests:view`      |  ✅   |     ✅      |     ✅     |    ✅     |
| `tests:manage`    |  ✅   |     ❌      |     ❌     |    ❌     |
| `audit:view`      |  ✅   |     ❌      |     ❌     |    ❌     |

Use the **role switcher** in the sidebar footer to test different roles instantly.

---

## 🗂 State Management

The app uses a **split state strategy**:

| State Type           | Tool                       | Purpose                                                   |
| -------------------- | -------------------------- | --------------------------------------------------------- |
| **Server state**     | TanStack Query v5          | API data fetching, caching, background refetching         |
| **Client UI state**  | Zustand                    | Filters, selections, modals, user preferences             |
| **Draft data**       | Zustand + `sessionStorage` | Unsaved result entries (persisted across page navigation) |
| **User preferences** | Zustand + `localStorage`   | Table page size, sidebar collapsed state                  |

---

## 📜 Available Scripts

| Script      | Command           | Description                                        |
| ----------- | ----------------- | -------------------------------------------------- |
| **Dev**     | `npm run dev`     | Start Vite dev server with HMR at `localhost:5173` |
| **Build**   | `npm run build`   | Type-check with `tsc` and build for production     |
| **Preview** | `npm run preview` | Preview production build locally                   |
| **Lint**    | `npm run lint`    | Run ESLint                                         |

---

## 🤝 Contributing

1. **Fork** the repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Unhinged.git
   cd Unhinged
   npm install
   npx msw init public --save
   ```
3. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Make your changes** and verify:
   ```bash
   npm run dev    # Test in browser
   npm run build  # Ensure no type errors
   ```
5. **Commit and push**:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```
6. Open a **Pull Request** on GitHub

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ using React + TypeScript + Vite
</p>
