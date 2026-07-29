# ClinicConnect Design System

> The single source of truth for visual design in the ClinicConnect application.
> Every future feature inherits from this system. Never diverge from it.

---

## 1. Color Palette

All tokens live in `src/design-system/tokens/colors.js`.

### Brand

| Token             | Value     | Usage                               |
|-------------------|-----------|-------------------------------------|
| `primary`         | `#2563EB` | Buttons, links, active states       |
| `primaryHover`    | `#1D4ED8` | Hover on primary interactive        |
| `primaryActive`   | `#1E40AF` | Pressed state                       |
| `primaryLight`    | `#EFF6FF` | Active nav bg, tinted surfaces      |

### Status

| Token           | Value     | Usage              |
|-----------------|-----------|--------------------|
| `success`       | `#16A34A` | Completed, active  |
| `warning`       | `#D97706` | Pending, caution   |
| `danger`        | `#DC2626` | Error, destructive |
| `info`          | `#0891B2` | Informational      |

### Structure

| Token           | Value     | Usage                          |
|-----------------|-----------|--------------------------------|
| `background`    | `#F8FAFC` | App / page background          |
| `surface`       | `#FFFFFF` | Cards, panels                  |
| `border`        | `#E2E8F0` | Component borders              |
| `divider`       | `#E2E8F0` | Section separators             |

### Typography

| Token            | Value     | Usage                  |
|------------------|-----------|------------------------|
| `textPrimary`    | `#0F172A` | Headings, key labels   |
| `textSecondary`  | `#475569` | Body, descriptions     |
| `textTertiary`   | `#94A3B8` | Hints, timestamps      |

### ✅ Do / ❌ Don't

```jsx
// ✅ Correct
import { colors } from '../../design-system/tokens';
style={{ color: colors.textSecondary }}

// ❌ Wrong — never hardcode colors
style={{ color: '#475569' }}
style={{ color: 'gray' }}
```

---

## 2. Typography Scale

All tokens live in `src/design-system/tokens/typography.js`.
Font: **Inter** (loaded from Google Fonts in `index.css`).

| Token       | Size  | Weight | Line-height | Letter-spacing | Usage                  |
|-------------|-------|--------|-------------|----------------|------------------------|
| `displayXL` | 48px  | 800    | 56px        | -0.025em       | Hero / marketing       |
| `display`   | 36px  | 700    | 44px        | -0.02em        | Large section titles   |
| `h1`        | 30px  | 700    | 38px        | -0.015em       | Page headings          |
| `h2`        | 24px  | 600    | 32px        | -0.01em        | Section headings       |
| `h3`        | 20px  | 600    | 28px        | -0.005em       | Card headings          |
| `title`     | 18px  | 600    | 26px        | 0              | Panel titles           |
| `subtitle`  | 16px  | 500    | 24px        | 0              | Subtitles, leads       |
| `bodyLarge` | 16px  | 400    | 26px        | 0              | Long-form text         |
| `body`      | 14px  | 400    | 22px        | 0              | Standard UI text       |
| `small`     | 13px  | 400    | 20px        | 0              | Secondary labels       |
| `caption`   | 12px  | 400    | 18px        | 0.01em         | Captions, metadata     |
| `overline`  | 11px  | 600    | 16px        | 0.08em         | Section labels (CAPS)  |

---

## 3. Spacing Scale

All tokens live in `src/design-system/tokens/spacing.js`. Based on 4px unit.

| Key    | Value | Common usage                      |
|--------|-------|-----------------------------------|
| `1`    | 4px   | Micro gaps (icon-label)           |
| `2`    | 8px   | Tight component padding           |
| `3`    | 12px  | Small component padding           |
| `4`    | 16px  | Standard component padding        |
| `6`    | 24px  | Card padding, section gaps        |
| `8`    | 32px  | Page horizontal padding           |
| `12`   | 48px  | Large section spacing             |

Layout constants:

| Token                    | Value  |
|--------------------------|--------|
| `sidebarWidth`           | 240px  |
| `sidebarCollapsedWidth`  | 72px   |
| `headerHeight`           | 64px   |
| `contentMaxWidth`        | 1280px |

---

## 4. Border Radius

All tokens in `src/design-system/tokens/radius.js`.

| Token  | Value   | Usage                                  |
|--------|---------|----------------------------------------|
| `xs`   | 4px     | Tags, chips, tiny elements             |
| `sm`   | 6px     | Buttons, small inputs                  |
| `md`   | 8px     | Standard cards, inputs                 |
| `nav`  | 10px    | Sidebar nav items                      |
| `lg`   | 12px    | Cards, panels, modals                  |
| `xl`   | 16px    | Large containers                       |
| `pill` | 9999px  | Badges, avatars, pills                 |

---

## 5. Shadow System

All tokens in `src/design-system/tokens/shadows.js`.

| Token        | Usage                              |
|--------------|------------------------------------|
| `card`       | Default card elevation             |
| `cardHover`  | Card on hover (slight lift)        |
| `sidebar`    | Sidebar right-edge shadow          |
| `header`     | Header bottom shadow               |
| `dropdown`   | Dropdowns, popovers                |
| `modal`      | Modals and dialogs                 |

---

## 6. Motion System

All tokens in `src/design-system/tokens/motion.js`.

### Durations

| Token    | Value  | Usage                           |
|----------|--------|---------------------------------|
| `fast`   | 100ms  | Micro-feedback (button press)   |
| `normal` | 200ms  | Standard hover/focus            |
| `slow`   | 300ms  | Sidebar collapse, page entry    |
| `slower` | 400ms  | Skeleton fade, large modals     |

### Easings

| Token      | Curve                        | Usage              |
|------------|------------------------------|--------------------|
| `standard` | `cubic-bezier(0.4,0,0.2,1)` | Enter + exit both  |
| `enter`    | `cubic-bezier(0,0,0.2,1)`   | Elements entering  |
| `exit`     | `cubic-bezier(0.4,0,1,1)`   | Elements exiting   |

---

## 7. Component Usage

### AppCard
```jsx
import { AppCard } from '../../components/common';
<AppCard hoverable onClick={handleClick}>Content here</AppCard>
```

### StatCard
```jsx
import { StatCard } from '../../components/common';
<StatCard
  title="Upcoming Appointments"
  value="5"
  icon={<CalendarOutlined />}
  color="blue"          // blue | green | purple | orange | red | cyan
  linkText="View all"
  onLink={() => navigate('/appointments')}
/>
```

### PageHeader
```jsx
import { PageHeader } from '../../components/common';
<PageHeader
  title="Patient Dashboard"
  subtitle="Here's what's happening today."
  emoji="👋"
  actions={<Button type="primary">Book</Button>}
/>
```

### StatusBadge
```jsx
import { StatusBadge } from '../../components/common';
<StatusBadge status="COMPLETED" />   // COMPLETED | SCHEDULED | PENDING | CANCELLED | ACTIVE
```

### RoleBadge
```jsx
import { RoleBadge } from '../../components/common';
<RoleBadge role="PATIENT" size="sm" />  // PATIENT | DOCTOR | ADMIN
```

### UserAvatar
```jsx
import { UserAvatar } from '../../components/common';
<UserAvatar user={user} size="md" ring />  // xs | sm | md | lg | xl | 2xl
```

### EmptyState
```jsx
import { EmptyState } from '../../components/common';
<EmptyState
  icon={<CalendarOutlined />}
  title="No appointments yet"
  description="Book your first appointment."
  action={<Button type="primary">Book Now</Button>}
/>
```

### LoadingState
```jsx
import { LoadingState } from '../../components/common';
<LoadingState message="Loading appointments…" />
<LoadingState fullPage />  // For route-level loading
```

---

## 8. Design Principles

### ✅ Always
- Import colors, spacing, radius from design tokens — never hardcode
- Use `AppCard` for all card containers
- Use `PageContainer` + `PageHeader` to open every page
- Use `StatusBadge` / `RoleBadge` for status/role display
- Use CSS variables (`var(--color-primary)`) in inline `style` props

### ❌ Never
- Hardcode colors, shadows, radii, or font sizes
- Style antd components individually — use `antdTheme.js`
- Import from antd directly in pages (wrap first in a common component)
- Use `className` for colors (use `style` + design tokens for precision)
- Use magic numbers for spacing (use the spacing scale)
