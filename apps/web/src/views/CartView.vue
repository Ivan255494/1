<template>
  <div class="cart">
    <div class="container">
      <div class="cart-header">
        <h1 class="cart-title">Корзина</h1>
        <p class="cart-subtitle">Выбранные товары</p>
      </div>

      <!-- Пустая корзина -->
      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <div class="empty-icon">
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <h2>Корзина пуста</h2>
        <p>Добавьте товары из каталога, чтобы оформить заказ</p>
        <router-link to="/catalog" class="btn btn-primary"> Перейти в каталог </router-link>
      </div>

      <!-- Корзина с товарами -->
      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartStore.items" :key="item.product._id" class="cart-item">
            <div class="item-image">
              <img v-if="item.product.image" :src="item.product.image" :alt="item.product.name" />
              <div v-else class="item-placeholder">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            </div>

            <div class="item-details">
              <h3 class="item-name">{{ item.product.name }}</h3>
              <p class="item-description">{{ item.product.description }}</p>
              <div class="item-meta">
                <span class="item-stock" :class="{ low: item.product.stock < 10 }">
                  {{ item.product.stock }} шт. в наличии
                </span>
              </div>
            </div>

            <div class="item-quantity">
              <button
                class="qty-btn"
                :disabled="item.quantity <= 1"
                @click="cartStore.updateQuantity(item.product._id, item.quantity - 1)"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <span class="qty-value">{{ item.quantity }}</span>
              <button
                class="qty-btn"
                :disabled="item.quantity >= item.product.stock"
                @click="cartStore.updateQuantity(item.product._id, item.quantity + 1)"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>

            <div class="item-price">
              <span class="price-label">Цена</span>
              <span class="price-value"
                >{{ formatPrice(item.product.price * item.quantity) }} ₽</span
              >
            </div>

            <button class="remove-btn" @click="cartStore.removeFromCart(item.product._id)">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="3 6 5 6 21 6" />
                <path
                  d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Итого -->
        <div class="cart-summary">
          <div class="summary-card">
            <h3>Итого</h3>

            <div class="summary-rows">
              <div class="summary-row">
                <span>Товары ({{ cartStore.totalItems }})</span>
                <span>{{ formatPrice(cartStore.subtotal) }} ₽</span>
              </div>
              <div class="summary-row">
                <span>Доставка</span>
                <span>{{
                  cartStore.deliveryPrice === 0
                    ? 'Бесплатно'
                    : formatPrice(cartStore.deliveryPrice) + ' ₽'
                }}</span>
              </div>
              <div v-if="cartStore.subtotal < 5000" class="free-delivery-hint">
                Бесплатная доставка от 5 000 ₽
              </div>
              <div class="summary-row total">
                <span>Итого к оплате</span>
                <span>{{ formatPrice(cartStore.total) }} ₽</span>
              </div>
            </div>

            <button class="btn btn-primary btn-lg checkout-btn" @click="openCheckout">
              Оформить заказ
            </button>

            <router-link to="/catalog" class="continue-shopping">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Продолжить покупки
            </router-link>
          </div>
        </div>
      </div>

      <!-- Модальное окно оформления заказа -->
      <div v-if="showCheckout" class="modal-overlay" @click.self="showCheckout = false">
        <div class="checkout-modal">
          <div class="modal-header">
            <h2>Оформление заказа</h2>
            <button class="close-btn" @click="showCheckout = false">
              <svg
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

          <form class="checkout-form" @submit.prevent="handleCheckout">
            <div class="form-section">
              <h3>Адрес доставки</h3>

              <div class="form-group">
                <label for="city" class="form-label">Город *</label>
                <input
                  id="city"
                  v-model="shippingAddress.city"
                  type="text"
                  class="form-input"
                  placeholder="Москва"
                  required
                />
              </div>

              <div class="form-group">
                <label for="street" class="form-label">Улица, дом, квартира *</label>
                <input
                  id="street"
                  v-model="shippingAddress.street"
                  type="text"
                  class="form-input"
                  placeholder="ул. Ленина, д. 1, кв. 10"
                  required
                />
              </div>

              <div class="form-group">
                <label for="zipCode" class="form-label">Индекс *</label>
                <input
                  id="zipCode"
                  v-model="shippingAddress.zipCode"
                  type="text"
                  class="form-input"
                  placeholder="123456"
                  required
                />
              </div>
            </div>

            <div class="form-section">
              <h3>Способ оплаты</h3>

              <div class="payment-methods">
                <label class="payment-option">
                  <input v-model="paymentMethod" type="radio" value="card" />
                  <span class="payment-card">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                      <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                    Банковская карта
                  </span>
                </label>

                <label class="payment-option">
                  <input v-model="paymentMethod" type="radio" value="cash" />
                  <span class="payment-card">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <rect x="2" y="6" width="20" height="12" rx="2" />
                      <circle cx="12" cy="12" r="2" />
                    </svg>
                    Наличными при получении
                  </span>
                </label>
              </div>

              <!-- Форма карты (фейковая) -->
              <div v-if="paymentMethod === 'card'" class="card-form">
                <div class="form-group">
                  <label for="cardNumber" class="form-label">Номер карты</label>
                  <input
                    id="cardNumber"
                    v-model="cardNumber"
                    type="text"
                    class="form-input"
                    placeholder="1234 5678 9012 3456"
                    maxlength="19"
                  />
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="cardExpiry" class="form-label">Срок</label>
                    <input
                      id="cardExpiry"
                      v-model="cardExpiry"
                      type="text"
                      class="form-input"
                      placeholder="MM/YY"
                      maxlength="5"
                    />
                  </div>
                  <div class="form-group">
                    <label for="cardCvv" class="form-label">CVV</label>
                    <input
                      id="cardCvv"
                      v-model="cardCvv"
                      type="text"
                      class="form-input"
                      placeholder="123"
                      maxlength="3"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div class="order-summary">
              <div class="summary-line">
                <span>Товары:</span>
                <span>{{ formatPrice(cartStore.subtotal) }} ₽</span>
              </div>
              <div class="summary-line">
                <span>Доставка:</span>
                <span>{{
                  cartStore.deliveryPrice === 0
                    ? 'Бесплатно'
                    : formatPrice(cartStore.deliveryPrice) + ' ₽'
                }}</span>
              </div>
              <div class="summary-line total">
                <span>Итого:</span>
                <span>{{ formatPrice(cartStore.total) }} ₽</span>
              </div>
            </div>

            <button
              type="submit"
              class="btn btn-primary btn-lg submit-btn"
              :disabled="cartStore.isLoading"
            >
              <span v-if="cartStore.isLoading" class="loading-spinner" />
              {{ cartStore.isLoading ? 'Оформление...' : 'Подтвердить заказ' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Модальное окно успешного заказа -->
      <div v-if="showSuccess" class="modal-overlay" @click.self="showSuccess = false">
        <div class="success-modal">
          <div class="success-icon">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h2>Заказ оформлен!</h2>
          <p>
            Номер заказа: <strong>{{ orderId }}</strong>
          </p>
          <p>Мы свяжемся с вами для подтверждения</p>
          <router-link to="/catalog" class="btn btn-primary" @click="showSuccess = false">
            Продолжить покупки
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const cartStore = useCartStore();
const authStore = useAuthStore();

const showCheckout = ref(false);
const showSuccess = ref(false);
const orderId = ref('');

const shippingAddress = reactive({
  city: '',
  street: '',
  zipCode: '',
  country: 'Россия',
});

const paymentMethod = ref('card');
const cardNumber = ref('');
const cardExpiry = ref('');
const cardCvv = ref('');

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function openCheckout() {
  authStore.initFromStorage();
  if (!authStore.token) {
    router.push('/login');
    return;
  }
  showCheckout.value = true;
}

async function handleCheckout() {
  try {
    const order = await cartStore.checkout(shippingAddress);
    orderId.value = order._id;
    showCheckout.value = false;
    showSuccess.value = true;

    // Сброс формы
    shippingAddress.city = '';
    shippingAddress.street = '';
    shippingAddress.zipCode = '';
    cardNumber.value = '';
    cardExpiry.value = '';
    cardCvv.value = '';
  } catch {
    // Error handling
  }
}
</script>

<style lang="scss" scoped>
.cart {
  padding: var(--spacing-8) 0;
  min-height: 100vh;
}

.cart-header {
  margin-bottom: var(--spacing-8);
  padding-bottom: var(--spacing-6);
  border-bottom: 1px solid var(--color-border);
}

.cart-title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-2);
}

.cart-subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-lg);
}

// Пустая корзина
.empty-cart {
  text-align: center;
  padding: var(--spacing-16) var(--spacing-8);

  .empty-icon {
    margin-bottom: var(--spacing-6);
    color: var(--color-text-tertiary);
  }

  h2 {
    font-size: var(--font-size-2xl);
    margin-bottom: var(--spacing-3);
    color: var(--color-text);
  }

  p {
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-8);
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
  }
}

// Содержимое корзины
.cart-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 380px;
  }
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: var(--spacing-4);
  padding: var(--spacing-5);
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  align-items: center;
  transition: all var(--transition-base);

  &:hover {
    box-shadow: var(--shadow-md);
    border-color: var(--color-primary);
  }

  @media (max-width: 768px) {
    grid-template-columns: 80px 1fr;
    gap: var(--spacing-3);

    .item-quantity,
    .item-price,
    .remove-btn {
      grid-column: 2;
    }
  }
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-bg-secondary);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
  }
}

.item-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-1);
  line-height: var(--line-height-snug);
}

.item-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-meta {
  display: flex;
  gap: var(--spacing-3);
  flex-wrap: wrap;
}

.item-stock {
  font-size: var(--font-size-xs);
  color: var(--color-success);

  &.low {
    color: var(--color-warning);
  }
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.qty-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--color-text);
  transition: all var(--transition-fast);

  &:hover:not(:disabled) {
    background: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.qty-value {
  min-width: 40px;
  text-align: center;
  font-weight: var(--font-weight-semibold);
}

.item-price {
  text-align: right;
}

.price-label {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-1);
}

.price-value {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.remove-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: var(--color-text-tertiary);
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);

  &:hover {
    color: var(--color-danger);
    background: rgba(239, 68, 68, 0.1);
  }
}

// Итого
.cart-summary {
  position: sticky;
  top: 100px;
}

.summary-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  padding: var(--spacing-6);

  h3 {
    font-size: var(--font-size-xl);
    margin-bottom: var(--spacing-5);
    padding-bottom: var(--spacing-4);
    border-bottom: 1px solid var(--color-border);
  }
}

.summary-rows {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-6);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);

  &.total {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    color: var(--color-text);
    padding-top: var(--spacing-3);
    border-top: 1px solid var(--color-border);
    margin-top: var(--spacing-2);
  }
}

.free-delivery-hint {
  font-size: var(--font-size-xs);
  color: var(--color-success);
  text-align: center;
  padding: var(--spacing-2);
  background: rgba(16, 185, 129, 0.1);
  border-radius: var(--radius-md);
}

.checkout-btn {
  width: 100%;
  margin-bottom: var(--spacing-4);
}

.continue-shopping {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }
}

// Модальные окна
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: var(--spacing-4);
}

.checkout-modal,
.success-modal {
  background: var(--color-surface);
  border-radius: var(--radius-2xl);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-6);
  border-bottom: 1px solid var(--color-border);

  h2 {
    font-size: var(--font-size-xl);
    margin: 0;
  }
}

.close-btn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  padding: var(--spacing-1);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);

  &:hover {
    color: var(--color-text);
    background: var(--color-bg-secondary);
  }
}

.checkout-form {
  padding: var(--spacing-6);
}

.form-section {
  margin-bottom: var(--spacing-6);

  h3 {
    font-size: var(--font-size-lg);
    margin-bottom: var(--spacing-4);
    color: var(--color-text);
  }
}

.form-group {
  margin-bottom: var(--spacing-4);
}

.form-label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  margin-bottom: var(--spacing-2);
}

.form-input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-base);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
  transition: all var(--transition-fast);

  &::placeholder {
    color: var(--color-text-tertiary);
  }

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(230, 57, 70, 0.1);
  }
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
}

.payment-option {
  cursor: pointer;

  input {
    display: none;
  }

  .payment-card {
    display: flex;
    align-items: center;
    gap: var(--spacing-3);
    padding: var(--spacing-4);
    border: 2px solid var(--color-border);
    border-radius: var(--radius-lg);
    transition: all var(--transition-fast);

    &:hover {
      border-color: var(--color-primary);
    }
  }

  input:checked + .payment-card {
    border-color: var(--color-primary);
    background: rgba(230, 57, 70, 0.05);
  }
}

.card-form {
  padding: var(--spacing-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  margin-top: var(--spacing-4);
}

.order-summary {
  padding: var(--spacing-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-6);
}

.summary-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);

  &.total {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    color: var(--color-text);
    padding-top: var(--spacing-2);
    border-top: 1px solid var(--color-border);
    margin-top: var(--spacing-2);
    margin-bottom: 0;
  }
}

.submit-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// Успешный заказ
.success-modal {
  text-align: center;
  padding: var(--spacing-10);
}

.success-icon {
  color: var(--color-success);
  margin-bottom: var(--spacing-6);
}

.success-modal h2 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-4);
}

.success-modal p {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-2);

  strong {
    color: var(--color-primary);
  }
}

.success-modal .btn {
  margin-top: var(--spacing-6);
}
</style>
