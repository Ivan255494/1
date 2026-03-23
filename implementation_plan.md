# Implementation Plan

## Overview
Исправление двух багов: 1) Заказы не отображаются в админ панели; 2) Цикл редиректа на регистрацию после попытки оплаты.

## Problem Analysis

### Bug 1: Orders not appearing in admin panel
- API endpoint `GET /api/orders` требует `authMiddleware` + `requireAdmin`
- Админ панель корректно отправляет запрос с токеном из `localStorage.getItem('token')`
- Проблема: админ панель может быть не авторизована или токен отсутствует/истек
- Админ должен залогиниться через `/api/auth/admin-login` с admin credentials

### Bug 2: Registration redirect loop
- В `CartView.vue` метод `openCheckout()` проверяет `if (!authStore.token)` и редиректит на `/login`
- `authStore.token` - это `ref`, инициализированный из `localStorage.getItem('token')` один раз при создании store
- После регистрации в `RegisterView.vue` вызывается `authStore.register()`, который устанавливает `token.value = data.token`
- Однако в `LoginView.vue` токен устанавливается вручную через `localStorage.setItem('token', data.token)` без вызова `authStore.login()`
- Проблема: `authStore.token` ref не синхронизируется с localStorage при внешних изменениях

## Types
No type changes required. Existing types are sufficient.

## Files

### Files to modify:

1. **apps/web/src/stores/auth.ts**
   - Make `token` reactive to localStorage changes
   - Add `initFromStorage()` method to sync token from localStorage
   - Ensure `login()` and `register()` properly sync state

2. **apps/web/src/views/LoginView.vue**
   - Use `authStore.login()` instead of manual localStorage manipulation
   - Remove manual token setting

3. **apps/web/src/views/CartView.vue**
   - Call `authStore.initFromStorage()` before checking token in `openCheckout()`
   - Or use computed property that always reads from localStorage

4. **apps/admin/src/stores/auth.ts**
   - Add error handling for failed profile fetch
   - Add logging for debugging authentication issues

5. **apps/admin/src/views/OrdersView.vue**
   - Add better error messages for authentication failures
   - Add retry mechanism or redirect to login if unauthorized

## Functions

### Modified functions:

1. **apps/web/src/stores/auth.ts - `useAuthStore`**
   - Add `token` as computed that reads from localStorage (not just initial ref)
   - Or add watcher to sync token ref with localStorage changes
   - Add `initFromStorage()` method

2. **apps/web/src/views/LoginView.vue - `handleLogin()`**
   - Replace manual localStorage.setItem with `authStore.login()`
   - Remove manual `authStore.user = data.user`

3. **apps/web/src/views/CartView.vue - `openCheckout()`**
   - Add call to `authStore.initFromStorage()` or use computed token
   - Ensure token check is always up-to-date

## Classes
No class changes required.

## Dependencies
No new dependencies required.

## Testing

### Manual testing steps:
1. **Bug 1 fix verification:**
   - Log in to admin panel with admin credentials
   - Create an order from web app
   - Verify order appears in admin panel orders list

2. **Bug 2 fix verification:**
   - Clear localStorage
   - Add items to cart
   - Click "Оформить заказ" - should redirect to login
   - Click "Зарегистрироваться"
   - Complete registration
   - Go back to cart
   - Click "Оформить заказ" - should open checkout modal (not redirect to login)

## Implementation Order

1. Fix `apps/web/src/stores/auth.ts` - make token reactive
2. Fix `apps/web/src/views/LoginView.vue` - use authStore.login()
3. Fix `apps/web/src/views/CartView.vue` - ensure token check is fresh
4. Fix `apps/admin/src/stores/auth.ts` - add error handling
5. Fix `apps/admin/src/views/OrdersView.vue` - add better error messages