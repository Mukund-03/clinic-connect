# ClinicConnect Frontend Architecture

> This document defines the structural decisions, library choices, and file organization for the ClinicConnect React frontend.

---

## Tech Stack Overview

- **Framework**: React 18 (Vite)
- **Styling**: Vanilla CSS + Design Tokens (No Tailwind for components)
- **Component Library**: Ant Design (v5)
- **Routing**: React Router DOM (v6)
- **Data Fetching**: Axios + TanStack React Query (v5)
- **Forms**: React Hook Form + Zod
- **Icons**: `@ant-design/icons`

---

## Folder Structure

The application is structured by **features**, grouping related components, hooks, and API services together, rather than globally separating them by type.

```text
src/
├── assets/             # Static assets (images, fonts, global icons)
├── components/         # Global shared components
│   ├── common/         # Presentational (Buttons, Cards, Badges)
│   └── layout/         # Structural (Header, Sidebar, Logo)
├── design-system/      # Single Source of Truth for styling
│   ├── tokens/         # Semantic tokens (colors, spacing, typography)
│   └── theme/          # Centralized Ant Design ConfigProvider overrides
├── features/           # Domain-specific logic (Auth, Patients, Appointments)
│   └── [feature]/      # e.g., auth/
│       ├── api/        # Axios calls specific to feature
│       ├── components/ # Components specific to feature
│       ├── context/    # React Contexts
│       ├── hooks/      # Custom React hooks (React Query)
│       └── utils/      # Helper functions
├── hooks/              # Global utility hooks (useWindowSize, useDebounce)
├── layouts/            # Page layouts (AppLayout, AuthLayout)
├── pages/              # Route entry points (assembled components)
├── providers/          # Global context providers (React Query, AntdProvider)
├── routes/             # AppRouter, ProtectedRoute, PublicRoute
├── services/           # Global services (Axios interceptors)
├── utils/              # Global utilities (formatters, parsers)
├── App.jsx             # Root component (holds providers)
├── index.css           # Global CSS variables & token mappings
└── main.jsx            # React entry
```

---

## Core Principles

### 1. Feature-Sliced Design
Code that changes together should live together. If a component, API call, or hook is only used by the "Auth" domain, it belongs in `src/features/auth/`. Global components live in `src/components/common/`.

### 2. The Design System is King
Never write bespoke CSS or inline colors/spacing. Every visual decision must route through `src/design-system/tokens`. Components consume tokens either via CSS custom properties (`var(--color-primary)`) or via JavaScript imports (`import { colors } from '@/design-system/tokens'`).

### 3. Centralized External UI
Ant Design is used for complex interactive components (Table, Modal, DatePicker, Select).
However, **we do not scatter `style={...}` overrides across the app**.
All Ant Design overrides are maintained centrally in `src/design-system/theme/antdTheme.js` to ensure uniform appearance.

### 4. Thin Pages, Thick Features
Files in `src/pages/` should contain very little logic. They act as "assemblers" — importing layouts and feature components to construct a route.

### 5. API Layer Abstraction
Never call `axios` directly inside a component.
All network requests go through `src/services/api.js` (for the configured instance) and are wrapped in feature-specific API functions (`features/auth/api/login.js`). Data fetching in components should exclusively use React Query (`useQuery`, `useMutation`).

---

## State Management Strategy

1. **Server State**: Managed exclusively by **TanStack React Query**. (Handles caching, deduplication, background updates).
2. **Global Client State**: Managed by **React Context** (Used sparingly, e.g., `AuthContext`, `ThemeContext`).
3. **Local UI State**: Managed by `useState` / `useReducer` inside components (e.g., modal open/close, active tabs).
4. **Form State**: Managed by **React Hook Form** + Zod for validation.

---

## Authentication Flow

1. User submits `LoginForm` (`features/auth/components/LoginForm.jsx`).
2. Calls `login` mutation (`features/auth/api/auth.js`).
3. Backend returns JWT `accessToken`.
4. JWT is saved to `localStorage`.
5. Axios Interceptor (`services/api.js`) automatically attaches `Authorization: Bearer <token>` to all subsequent requests.
6. `AuthContext` updates user state and triggers React Router to push the user into the `AppLayout`.
