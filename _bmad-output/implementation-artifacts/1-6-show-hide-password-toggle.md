# Story 1.6: Show/Hide Password Toggle

Status: done

## Story

As a user on a login, registration, or password reset page,
I want to toggle the visibility of my password,
so that I can verify what I've typed and reduce failed attempts.

## Acceptance Criteria

1. **Given** a user on the login page **When** they click the eye icon next to the password field **Then** the password becomes visible (input type changes to "text") and the icon changes to eye-off

2. **Given** a user viewing their password **When** they click the eye-off icon **Then** the password is hidden again (input type changes back to "password") and the icon changes to eye

3. **Given** a user on the registration page **When** they interact with the password toggle **Then** the same show/hide behavior works correctly

4. **Given** a user on the reset password confirmation page **When** they interact with the password toggle **Then** the same show/hide behavior works correctly

5. **Given** a screen reader user **When** the toggle button is focused **Then** it announces "Show input" or "Hide input" appropriately

6. **Given** a user tabbing through the login form **When** they tab past the password input **Then** the toggle button is skipped (tabIndex=-1) and focus moves to the next form element

## Tasks / Subtasks

- [x] Task 1: Create `PasswordInput` component (AC: #1, #2, #5, #6)
  - [x] Create `src/components/ui/password-input.tsx` as a `"use client"` component
  - [x] Wrap `Input` in a `relative` div container
  - [x] Use `React.forwardRef` to forward the input ref
  - [x] Manage internal `showPassword` state (default `false`)
  - [x] Toggle input `type` between `"password"` and `"text"`
  - [x] Render toggle button with `Eye`/`EyeOff` Lucide icons (absolutely positioned right)
  - [x] Toggle button: `type="button"`, `aria-label="Show input"` / `"Hide input"`, `tabIndex={-1}`
  - [x] Add `pr-9` right padding to Input to prevent text overlapping the icon

- [x] Task 2: Replace `Input` with `PasswordInput` in login form (AC: #1)
  - [x] Import `PasswordInput` from `@/components/ui/password-input` in `src/app/(auth)/login/page.tsx`
  - [x] Replace `<Input id="password" type="password" ...>` with `<PasswordInput id="password" ...>`

- [x] Task 3: Replace `Input` with `PasswordInput` in registration form (AC: #3)
  - [x] Same swap in `src/app/(auth)/register/page.tsx`

- [x] Task 4: Replace `Input` with `PasswordInput` in password reset confirm form (AC: #4)
  - [x] Same swap in `src/app/(auth)/reset-password/confirm/page.tsx`

- [x] Task 5: Add unit test for `PasswordInput` component (AC: #1, #2, #5, #6)
  - [x] Create `src/components/ui/password-input.test.tsx`
  - [x] Test toggle behavior, aria-label changes, type switching, ref forwarding, tabIndex, props passthrough
  - [x] 6 tests passing

## Dev Notes

- **Quick-spec workflow** — This story was specced using `/bmad-bmm-quick-spec` (4-step: Understand → Investigate → Generate → Review) rather than `/bmad-bmm-create-story`. Full tech spec at `tech-spec-show-hide-password-toggle.md`.
- **Scope decision** — Post-checkout registration form (`PostCheckoutRegistration.tsx`) excluded; can be added later with a single import swap.
- **aria-label collision** — Initial aria-labels "Show password"/"Hide password" caused Playwright's `getByLabel('Password')` to match 2 elements. Changed to "Show input"/"Hide input" to avoid the collision.
- **No new dependencies** — Uses `Eye` and `EyeOff` from Lucide React (already installed).

## Verification Checklist

| AC# | Description | Key Components | Tests |
|-----|-------------|----------------|-------|
| 1 | Toggle on login, register, reset | `src/components/ui/password-input.tsx` | `src/components/ui/password-input.test.tsx`, `e2e/register.spec.ts`, `e2e/login.spec.ts` |
| 2 | Screen reader announcements | `src/components/ui/password-input.tsx` | `src/components/ui/password-input.test.tsx` |
