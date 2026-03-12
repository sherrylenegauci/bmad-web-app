---
title: 'Show/Hide Password Toggle'
slug: 'show-hide-password-toggle'
created: '2026-03-11'
status: 'ready-for-dev'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['React', 'Next.js', 'Base UI', 'react-hook-form', 'Zod', 'Lucide React', 'Tailwind CSS']
files_to_modify: ['src/components/ui/password-input.tsx', 'src/app/(auth)/login/page.tsx', 'src/app/(auth)/register/page.tsx', 'src/app/(auth)/reset-password/confirm/page.tsx']
code_patterns: ['react-hook-form register() with destructured ref', 'Base UI InputPrimitive wrapper', 'aria-describedby + aria-invalid for errors', 'forwardRef for ref merging']
test_patterns: ['No unit tests for auth pages — E2E coverage only via e2e/login.spec.ts, e2e/register.spec.ts, e2e/reset-password.spec.ts']
---

# Tech-Spec: Show/Hide Password Toggle

**Created:** 2026-03-11

## Overview

### Problem Statement

Users cannot verify what they've typed in password fields, leading to frustration and failed login/registration attempts. All password inputs use plain `type="password"` with no visibility toggle.

### Solution

Create a reusable `PasswordInput` component that wraps the existing shadcn/ui `Input` with an eye/eye-off toggle icon (Lucide), and apply it to the 3 main auth forms.

### Scope

**In Scope:**
- Login form (`src/app/(auth)/login/page.tsx`)
- Registration form (`src/app/(auth)/register/page.tsx`)
- Password reset confirmation form (`src/app/(auth)/reset-password/confirm/page.tsx`)
- Reusable `PasswordInput` component with eye/eye-off toggle

**Out of Scope:**
- Post-checkout registration form (`src/components/checkout/PostCheckoutRegistration.tsx`)
- Password strength meter
- Any validation changes

## Context for Development

### Codebase Patterns

- All auth forms are `"use client"` components using `react-hook-form` with `zodResolver` and `mode: "onBlur"`
- Password fields use `register("password")` with destructured `ref` + `...rest` spread pattern
- Custom ref merging: `ref={(e) => { formRef(e); (ref as MutableRefObject).current = e }}`
- `Input` component wraps Base UI's `InputPrimitive` — accepts standard `React.ComponentProps<"input">`
- Error display uses `aria-describedby` + `aria-invalid` attributes
- Lucide React icons already used throughout the project

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/components/ui/input.tsx` | Existing Input component wrapping Base UI InputPrimitive |
| `src/app/(auth)/login/page.tsx` | Login form — password field at lines 111-122 |
| `src/app/(auth)/register/page.tsx` | Registration form — password field at lines 127-138 |
| `src/app/(auth)/reset-password/confirm/page.tsx` | Reset confirm form — password field at lines 126-137 |
| `e2e/login.spec.ts` | E2E tests for login flow |
| `e2e/register.spec.ts` | E2E tests for registration flow |
| `e2e/reset-password.spec.ts` | E2E tests for password reset flow |

### Technical Decisions

- **New component file** `src/components/ui/password-input.tsx` — keeps Input untouched, follows shadcn pattern of one component per file
- **Uses `React.forwardRef`** to support the existing ref merging pattern in all 3 forms
- **Internal state** for `showPassword` toggle — no need for controlled mode
- **Accessible toggle button**: `aria-label="Show password"` / `"Hide password"`, `type="button"` to prevent form submission
- **Lucide icons**: `Eye` and `EyeOff` — already available in the project

## Implementation Plan

### Tasks

- [ ] Task 1: Create `PasswordInput` component
  - File: `src/components/ui/password-input.tsx` (new)
  - Action: Create a `"use client"` component that:
    - Wraps `Input` in a `relative` div container
    - Uses `React.forwardRef` to forward the input ref
    - Manages internal `showPassword` state (default `false`)
    - Toggles input `type` between `"password"` and `"text"`
    - Renders toggle button (absolutely positioned right) with `Eye`/`EyeOff` Lucide icons
    - Toggle button: `type="button"`, `aria-label="Show password"` / `"Hide password"`, `tabIndex={-1}` to keep focus on the input during form tab navigation
    - Passes all remaining props through to `Input`
  - Notes: Add `pr-9` (right padding) to the Input to prevent text overlapping the icon

- [ ] Task 2: Replace `Input` with `PasswordInput` in login form
  - File: `src/app/(auth)/login/page.tsx`
  - Action: Import `PasswordInput` from `@/components/ui/password-input`, replace `<Input id="password" type="password" ...>` with `<PasswordInput id="password" ...>` (drop `type` prop — component handles it internally)

- [ ] Task 3: Replace `Input` with `PasswordInput` in registration form
  - File: `src/app/(auth)/register/page.tsx`
  - Action: Same swap as Task 2

- [ ] Task 4: Replace `Input` with `PasswordInput` in password reset confirm form
  - File: `src/app/(auth)/reset-password/confirm/page.tsx`
  - Action: Same swap as Task 2

- [ ] Task 5: Add unit test for `PasswordInput` component
  - File: `src/components/ui/password-input.test.tsx` (new)
  - Action: Test toggle behavior, aria-label changes, type switching, ref forwarding

### Acceptance Criteria

- [ ] AC 1: Given a user on the login page, when they click the eye icon next to the password field, then the password becomes visible (input type changes to "text") and the icon changes to eye-off
- [ ] AC 2: Given a user viewing their password, when they click the eye-off icon, then the password is hidden again (input type changes back to "password") and the icon changes to eye
- [ ] AC 3: Given a user on the registration page, when they interact with the password toggle, then the same show/hide behavior works correctly
- [ ] AC 4: Given a user on the reset password confirmation page, when they interact with the password toggle, then the same show/hide behavior works correctly
- [ ] AC 5: Given a screen reader user, when the toggle button is focused, then it announces "Show password" or "Hide password" appropriately
- [ ] AC 6: Given a user tabbing through the login form, when they tab past the password input, then the toggle button is skipped (tabIndex=-1) and focus moves to the next form element

## Additional Context

### Dependencies

- No new dependencies required — Lucide React (`Eye`, `EyeOff`) already installed

### Testing Strategy

- **Unit test**: `src/components/ui/password-input.test.tsx` — test toggle state, type attribute, aria-label, ref forwarding
- **E2E**: Existing login/register/reset-password E2E tests will continue to pass (password field still accepts input). No new E2E tests needed as the toggle is a visual enhancement.

### Notes

- The toggle button uses `tabIndex={-1}` to avoid disrupting form tab order. Users can still click it, but keyboard-only users tab directly from password to submit. This follows the pattern used by major auth providers (Google, GitHub).
- If we later want the post-checkout registration form to have the toggle, it's a single-line import swap.
