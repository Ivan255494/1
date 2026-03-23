<template>
  <div class="returns-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Возврат товара</h1>
        <p class="page-subtitle">Условия и порядок возврата товара в компании Старт33</p>
      </div>

      <div class="content-section">
        <h2>Общие условия возврата</h2>
        <p>
          В соответствии с Законом РФ «О защите прав потребителей» вы имеете право на возврат товара
          надлежащего качества в течение 14 дней с момента получения заказа, не считая дня покупки.
        </p>

        <div class="info-box">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <div>
            <strong>Важно!</strong> Товар должен быть в оригинальной упаковке, без следов
            использования и с сохранением всех ярлыков.
          </div>
        </div>

        <h2>Товары, не подлежащие возврату</h2>
        <ul>
          <li>Автомобильные масла и технические жидкости вскрытой упаковки</li>
          <li>Электрические компоненты после установки</li>
          <li>Товары, изготовленные по индивидуальному заказу</li>
          <li>Расходные материалы, бывшие в употреблении</li>
        </ul>

        <h2>Порядок возврата</h2>
        <div class="steps">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Свяжитесь с нами</h3>
              <p>
                Позвоните по телефону <a href="tel:+74922123456">+7 (4922) 12-34-56</a> или напишите
                на <a href="mailto:info@start33.ru">info@start33.ru</a>
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Подготовьте товар</h3>
              <p>Упакуйте товар в оригинальную упаковку, приложите чек и гарантийный талон</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Передайте товар</h3>
              <p>Привезите товар в наш магазин или отправьте транспортной компанией</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Получите возврат</h3>
              <p>Денежные средства будут возвращены в течение 10 рабочих дней</p>
            </div>
          </div>
        </div>

        <h2>Возврат товара ненадлежащего качества</h2>
        <p>
          Если вы обнаружили дефект или брак товара, мы заменим его или вернем деньги в полном
          объеме. Возврат товара ненадлежащего качества возможен в течение гарантийного срока.
        </p>

        <div class="contact-cta">
          <h3>Остались вопросы?</h3>
          <p>Свяжитесь с нашей службой поддержки, мы поможем решить любой вопрос</p>
          <router-link to="/contacts" class="btn btn-primary">Связаться с нами</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Returns page component
</script>

<style lang="scss" scoped>
.returns-page {
  padding: var(--spacing-8) 0 var(--spacing-16);
}

.page-header {
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.page-title {
  font-family: var(--font-family-display);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-dark);
  margin-bottom: var(--spacing-4);
}

.page-subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.content-section {
  max-width: 800px;
  margin: 0 auto;

  h2 {
    font-family: var(--font-family-display);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-semibold);
    color: var(--color-dark);
    margin: var(--spacing-8) 0 var(--spacing-4);
  }

  p {
    font-size: var(--font-size-base);
    line-height: var(--line-height-relaxed);
    color: var(--color-text-secondary);
    margin-bottom: var(--spacing-4);
  }

  ul {
    margin: var(--spacing-4) 0;
    padding-left: var(--spacing-6);

    li {
      font-size: var(--font-size-base);
      line-height: var(--line-height-relaxed);
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-2);
    }
  }

  a {
    color: var(--color-primary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.info-box {
  display: flex;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background: rgba(230, 57, 70, 0.08);
  border: 1px solid rgba(230, 57, 70, 0.2);
  border-radius: var(--radius-lg);
  margin: var(--spacing-6) 0;

  svg {
    flex-shrink: 0;
    color: var(--color-primary);
  }

  div {
    font-size: var(--font-size-sm);
    color: var(--color-text);
    line-height: var(--line-height-relaxed);
  }
}

.steps {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  margin: var(--spacing-6) 0;
}

.step {
  display: flex;
  gap: var(--spacing-4);
}

.step-number {
  width: 40px;
  height: 40px;
  background: var(--gradient-primary);
  color: white;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-bold);
  flex-shrink: 0;
}

.step-content {
  h3 {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-dark);
    margin-bottom: var(--spacing-2);
  }

  p {
    margin-bottom: 0;
  }
}

.contact-cta {
  text-align: center;
  padding: var(--spacing-8);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-xl);
  margin-top: var(--spacing-12);

  h3 {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    color: var(--color-dark);
    margin-bottom: var(--spacing-2);
  }

  p {
    margin-bottom: var(--spacing-6);
  }
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-6);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  border-radius: var(--radius-lg);
  text-decoration: none;
  transition: all var(--transition-fast);
  cursor: pointer;
  border: none;

  &.btn-primary {
    background: var(--gradient-primary);
    color: white;

    &:hover {
      box-shadow: var(--shadow-colored);
      transform: translateY(-2px);
    }
  }
}
</style>
