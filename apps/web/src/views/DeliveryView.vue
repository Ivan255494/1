<template>
  <div class="page">
    <div class="container">
      <div class="page-header">
        <h1>Доставка и оплата</h1>
        <p class="page-subtitle">Удобные способы получения и оплаты заказов</p>
      </div>

      <div class="content-grid">
        <div class="content-section">
          <h2>Способы доставки</h2>

          <div class="delivery-methods">
            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M4 18v-8h16v8" />
                  <path d="M4 14l8-4 8 4" />
                  <path d="M4 22l10-6 10 6" />
                  <line x1="2" y1="22" x2="22" y2="22" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Самовывоз</h3>
                <p>Бесплатно</p>
                <div class="method-details">
                  <span class="badge">В день заказа</span>
                  <span class="badge">В удобное время</span>
                </div>
                <p class="method-description">
                  Заберите свой заказ самостоятельно по адресу: г. Владимир, ул. Автозаводская, 15
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M1 3h15v13H1z" />
                  <path d="M16 8h4l3 5v6a1 1 0 0 1-1 1h-2" />
                  <path d="M8 11v4" />
                  <path d="M4 15h7" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Курьерская доставка</h3>
                <p>от 300 ₽</p>
                <div class="method-details">
                  <span class="badge">По Владимиру</span>
                  <span class="badge">1-2 дня</span>
                </div>
                <p class="method-description">
                  Доставка курьером по городу Владимиру и ближайшим районам. Оплата при получении.
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Почта России</h3>
                <p>от 400 ₽</p>
                <div class="method-details">
                  <span class="badge">По России</span>
                  <span class="badge">3-7 дней</span>
                </div>
                <p class="method-description">
                  Доставка почтой по всей России. Отправление 1-2 раза в неделю. Страховка включена.
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Транспортные компании</h3>
                <p>от 500 ₽</p>
                <div class="method-details">
                  <span class="badge">По РФ и СНГ</span>
                  <span class="badge">2-5 дней</span>
                </div>
                <p class="method-description">
                  Доставка через СДЭК, Деловые Линии, ПЭК и другие транспортные компании. Экономия
                  на доставке.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="content-section">
          <h2>Способы оплаты</h2>

          <div class="payment-methods">
            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Наличными</h3>
                <p>При получении</p>
                <p class="method-description">
                  Оплата наличными курьеру или при самовывозе. Без комиссии.
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                  />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Банковской картой</h3>
                <p>Онлайн</p>
                <p class="method-description">
                  Безопасная оплата картами Visa, MasterCard, МИР. Без комиссии.
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Электронные деньги</h3>
                <p>QIWI, WebMoney</p>
                <p class="method-description">
                  Оплата через популярные электронные кошельки. Быстро и удобно.
                </p>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                  />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div class="method-content">
                <h3>Безналичный расчет</h3>
                <p>Для юридических лиц</p>
                <p class="method-description">
                  Оплата по счету для организаций. Все необходимые документы.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="content-section">
          <h2>Условия доставки</h2>

          <div class="conditions-grid">
            <div class="condition-item">
              <h3>Сроки доставки</h3>
              <ul>
                <li>Самовывоз: в день заказа</li>
                <li>Владимир: 1-2 рабочих дня</li>
                <li>Владимирская область: 2-3 рабочих дня</li>
                <li>Россия: 3-7 рабочих дней</li>
              </ul>
            </div>

            <div class="condition-item">
              <h3>Гарантии</h3>
              <ul>
                <li>Товары проверяются перед отправкой</li>
                <li>Страховка при отправке почтой</li>
                <li>Возврат в течение 14 дней</li>
                <li>Обмен при несоответствии</li>
              </ul>
            </div>

            <div class="condition-item">
              <h3>Работаем с</h3>
              <ul>
                <li>Физическими лицами</li>
                <li>Юридическими лицами</li>
                <li>Оптовыми покупателями</li>
                <li>Автосервисами</li>
              </ul>
            </div>

            <div class="condition-item">
              <h3>Особые условия</h3>
              <ul>
                <li>Бесплатная доставка от 10 000 ₽</li>
                <li>Скидки постоянным клиентам</li>
                <li>Индивидуальный подход</li>
                <li>Консультация специалиста</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="content-section">
          <h2>Важная информация</h2>
          <div class="info-box">
            <div class="info-item">
              <h3>Подтверждение заказа</h3>
              <p>
                После оформления заказа с вами свяжется менеджер для подтверждения деталей доставки
                и оплаты. Пожалуйста, указывайте актуальный номер телефона.
              </p>
            </div>

            <div class="info-item">
              <h3>График работы</h3>
              <p>
                Пункт самовывоза работает: Пн-Пт 9:00-19:00, Сб 10:00-16:00. В воскресенье выходной.
                Заказы, оформленные в выходные дни, обрабатываются в понедельник.
              </p>
            </div>

            <div class="info-item">
              <h3>Возврат и обмен</h3>
              <p>
                Товары надлежащего качества можно вернуть в течение 14 дней с момента получения.
                Возврат осуществляется за счет покупателя. При обнаружении брака - доставка за наш
                счет.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Page component - no additional logic needed
</script>

<style lang="scss" scoped>
.page {
  padding: var(--spacing-8) 0;
}

.page-header {
  margin-bottom: var(--spacing-10);
  text-align: center;
}

.page-header h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-2);
}

.page-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
}

.content-grid {
  display: grid;
  gap: var(--spacing-8);
}

.content-section {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-8);
  border: 1px solid var(--color-border);
}

.content-section h2 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-6);
  color: var(--color-dark);
}

.delivery-methods,
.payment-methods {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.method-card {
  display: flex;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }
}

.method-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  border-radius: var(--radius-md);
  color: white;
  flex-shrink: 0;
}

.method-content h3 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-1);
  color: var(--color-dark);
}

.method-content p {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-2);
}

.method-details {
  display: flex;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-3);
}

.badge {
  display: inline-block;
  padding: 2px 8px;
  background: rgba(230, 57, 70, 0.1);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-full);
  border: 1px solid rgba(230, 57, 70, 0.2);
}

.method-description {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
}

.conditions-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-4);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.condition-item {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
  border: 1px solid var(--color-border);

  h3 {
    font-size: var(--font-size-base);
    margin-bottom: var(--spacing-2);
    color: var(--color-dark);
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      padding: var(--spacing-1) 0;
      color: var(--color-text-secondary);
      border-bottom: 1px solid var(--color-border);

      &:last-child {
        border-bottom: none;
      }

      &::before {
        content: '✓';
        color: var(--color-success);
        font-weight: var(--font-weight-bold);
        margin-right: var(--spacing-2);
      }
    }
  }
}

.info-box {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.info-item {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4);
  border: 1px solid var(--color-border);

  h3 {
    font-size: var(--font-size-base);
    margin-bottom: var(--spacing-2);
    color: var(--color-dark);
  }

  p {
    color: var(--color-text-secondary);
    line-height: var(--line-height-relaxed);
  }
}
</style>
