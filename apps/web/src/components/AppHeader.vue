<template>
  <header class="app-header">
    <div class="container">
      <div class="header-content">
        <!-- Логотип -->
        <router-link to="/" class="logo">
          <div class="logo-icon">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 2L4 8V16C4 23.2 9.12 29.84 16 32C22.88 29.84 28 23.2 28 16V8L16 2Z"
                fill="url(#logo-gradient)"
              />
              <path
                d="M16 6L8 10V16C8 21.12 11.52 25.84 16 28C20.48 25.84 24 21.12 24 16V10L16 6Z"
                fill="white"
                fill-opacity="0.3"
              />
              <path
                d="M12 16L15 19L20 13"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <defs>
                <linearGradient
                  id="logo-gradient"
                  x1="4"
                  y1="2"
                  x2="28"
                  y2="32"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#e63946" />
                  <stop offset="1" stop-color="#c1121f" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div class="logo-text">
            <span class="logo-name">Старт33</span>
            <span class="logo-tagline">автозапчасти</span>
          </div>
        </router-link>

        <!-- Поиск -->
        <div class="search-wrapper">
          <div class="search-box">
            <svg
              class="search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Поиск запчастей..."
              class="search-input"
              @keyup.enter="handleSearch"
            />
            <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <button class="search-btn" @click="handleSearch">Найти</button>
        </div>

        <!-- Навигация -->
        <nav class="nav-links">
          <router-link to="/catalog" class="nav-link">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>Каталог</span>
          </router-link>

          <!-- Выпадающий список Информация -->
          <div
            class="nav-dropdown"
            @mouseenter="isInfoOpen = true"
            @mouseleave="isInfoOpen = false"
          >
            <button class="nav-link dropdown-trigger">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>Информация</span>
              <svg
                class="dropdown-arrow"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6,9 12,15 18,9" />
              </svg>
            </button>
            <div v-if="isInfoOpen" class="dropdown-menu">
              <router-link to="/about" class="dropdown-item" @click="isInfoOpen = false">
                О компании
              </router-link>
              <router-link to="/delivery" class="dropdown-item" @click="isInfoOpen = false">
                Доставка и оплата
              </router-link>
              <router-link to="/warranty" class="dropdown-item" @click="isInfoOpen = false">
                Гарантия
              </router-link>
              <router-link to="/returns" class="dropdown-item" @click="isInfoOpen = false">
                Возврат товара
              </router-link>
              <router-link to="/contacts" class="dropdown-item" @click="isInfoOpen = false">
                Контакты
              </router-link>
            </div>
          </div>

          <router-link to="/cart" class="nav-link cart-link">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Корзина</span>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </router-link>

          <template v-if="!authStore.user">
            <router-link to="/login" class="nav-link login-link">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10,17 15,12 10,7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>Войти</span>
            </router-link>
          </template>

          <template v-else>
            <button class="nav-link logout-btn" @click="handleLogout">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16,17 21,12 16,7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Выйти</span>
            </button>
          </template>
        </nav>

        <!-- Мобильное меню -->
        <button class="mobile-menu-btn" @click="isMobileMenuOpen = !isMobileMenuOpen">
          <svg
            v-if="!isMobileMenuOpen"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <svg
            v-else
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <!-- Мобильное меню dropdown -->
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <div class="mobile-search">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Поиск запчастей..."
            class="mobile-search-input"
            @keyup.enter="handleSearch"
          />
        </div>
        <nav class="mobile-nav">
          <router-link to="/catalog" class="mobile-nav-link" @click="isMobileMenuOpen = false">
            Каталог
          </router-link>
          <router-link to="/cart" class="mobile-nav-link" @click="isMobileMenuOpen = false">
            Корзина
            <span v-if="cartCount > 0" class="mobile-cart-badge">{{ cartCount }}</span>
          </router-link>
          <router-link to="/about" class="mobile-nav-link" @click="isMobileMenuOpen = false">
            О компании
          </router-link>
          <router-link to="/delivery" class="mobile-nav-link" @click="isMobileMenuOpen = false">
            Доставка и оплата
          </router-link>
          <router-link to="/contacts" class="mobile-nav-link" @click="isMobileMenuOpen = false">
            Контакты
          </router-link>
          <template v-if="!authStore.user">
            <router-link to="/login" class="mobile-nav-link" @click="isMobileMenuOpen = false">
              Войти
            </router-link>
          </template>
          <template v-else>
            <button class="mobile-nav-link" @click="handleLogout">Выйти</button>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const searchQuery = ref('');
const isMobileMenuOpen = ref(false);
const isInfoOpen = ref(false);
const cartCount = computed(() => cartStore.totalItems);

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/catalog', query: { search: searchQuery.value } });
    isMobileMenuOpen.value = false;
  }
}

function handleLogout() {
  authStore.logout();
  isMobileMenuOpen.value = false;
  router.push('/');
}
</script>

<style lang="scss" scoped>
.app-header {
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  border-bottom: 1px solid var(--color-border);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-6);
  height: 72px;
}

// Логотип
.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  width: 40px;
  height: 40px;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-name {
  font-family: var(--font-family-display);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-dark);
  line-height: 1.2;
}

.logo-tagline {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

// Поиск
.search-wrapper {
  display: none;
  flex: 1;
  max-width: 480px;
  gap: var(--spacing-2);

  @media (min-width: 768px) {
    display: flex;
  }
}

.search-box {
  position: relative;
  flex: 1;
}

.search-icon {
  position: absolute;
  left: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-tertiary);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  padding-left: calc(var(--spacing-3) + 20px + var(--spacing-2));
  padding-right: calc(var(--spacing-3) + 20px + var(--spacing-2));
  font-size: var(--font-size-sm);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-bg);
  color: var(--color-text);
  transition: all var(--transition-fast);

  &::placeholder {
    color: var(--color-text-tertiary);
  }

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    background: var(--color-surface);
    box-shadow: 0 0 0 3px rgba(230, 57, 70, 0.1);
  }
}

.search-clear {
  position: absolute;
  right: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--color-text-tertiary);
  cursor: pointer;
  padding: var(--spacing-1);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);

  &:hover {
    color: var(--color-text);
    background: var(--color-bg-secondary);
  }
}

.search-btn {
  padding: var(--spacing-3) var(--spacing-6);
  background: var(--gradient-primary);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;

  &:hover {
    box-shadow: var(--shadow-colored);
    transform: translateY(-1px);
  }
}

// Навигация
.nav-links {
  display: none;
  align-items: center;
  gap: var(--spacing-1);

  @media (min-width: 1024px) {
    display: flex;
  }
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-3);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
  border: none;
  background: none;
  cursor: pointer;
  position: relative;

  &:hover {
    color: var(--color-primary);
    background: var(--color-bg-secondary);
  }

  &.router-link-active {
    color: var(--color-primary);
    background: rgba(230, 57, 70, 0.1);
  }
}

// Dropdown
.nav-dropdown {
  position: relative;
}

.dropdown-trigger {
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
}

.dropdown-arrow {
  transition: transform var(--transition-fast);
}

.nav-dropdown:hover .dropdown-arrow {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 200px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: var(--spacing-2);
  z-index: var(--z-dropdown);
  animation: fadeIn 0.15s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: block;
  padding: var(--spacing-2) var(--spacing-3);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);

  &:hover {
    color: var(--color-primary);
    background: var(--color-bg-secondary);
  }

  &.router-link-active {
    color: var(--color-primary);
    background: rgba(230, 57, 70, 0.1);
  }
}

.cart-link {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: var(--color-primary);
  color: white;
  font-size: 11px;
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.login-link {
  color: var(--color-primary);

  &:hover {
    background: rgba(230, 57, 70, 0.1);
  }
}

.logout-btn {
  color: var(--color-text-tertiary);

  &:hover {
    color: var(--color-danger);
    background: rgba(239, 68, 68, 0.1);
  }
}

// Мобильное меню
.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  color: var(--color-text);
  cursor: pointer;
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);

  &:hover {
    background: var(--color-bg-secondary);
  }

  @media (min-width: 1024px) {
    display: none;
  }
}

.mobile-menu {
  display: block;
  padding: var(--spacing-4) 0;
  border-top: 1px solid var(--color-border);
  animation: slideDown 0.2s ease-out;

  @media (min-width: 1024px) {
    display: none;
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-search {
  margin-bottom: var(--spacing-4);
}

.mobile-search-input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-base);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-bg);
  color: var(--color-text);

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-3) var(--spacing-4);
  color: var(--color-text);
  text-decoration: none;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
  border: none;
  background: none;
  cursor: pointer;
  width: 100%;
  text-align: left;

  &:hover {
    background: var(--color-bg-secondary);
    color: var(--color-primary);
  }

  &.router-link-active {
    color: var(--color-primary);
    background: rgba(230, 57, 70, 0.1);
  }
}

.mobile-cart-badge {
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  background: var(--color-primary);
  color: white;
  font-size: 12px;
  font-weight: var(--font-weight-bold);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
</style>
