<template>
  <div class="terms-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Пользовательское соглашение</h1>
        <p class="page-subtitle">Условия использования сайта start33.ru</p>
      </div>

      <div class="content-section">
        <div class="update-date">Дата последнего обновления: 1 января 2024 г.</div>

        <h2>1. Общие положения</h2>
        <p>
          Настоящее Пользовательское соглашение (далее — «Соглашение») регулирует отношения между
          ООО «Старт33» (далее — «Компания») и пользователем сайта start33.ru (далее —
          «Пользователь»).
        </p>
        <p>
          Используя сайт, Пользователь подтверждает, что ознакомился с условиями настоящего
          Соглашения, понимает и принимает их в полном объеме.
        </p>

        <h2>2. Предмет соглашения</h2>
        <p>
          Компания предоставляет Пользователю возможность использовать сайт для просмотра каталога
          товаров, оформления заказов и получения информации о товарах и услугах Компании.
        </p>

        <h2>3. Регистрация и аккаунт</h2>
        <p>
          Для оформления заказов Пользователь может пройти процедуру регистрации, указав достоверную
          информацию. Пользователь несет ответственность за:
        </p>
        <ul>
          <li>Сохранность своих учетных данных</li>
          <li>Все действия, совершенные под его учетной записью</li>
          <li>Немедленное уведомление Компании о несанкционированном доступе</li>
        </ul>

        <h2>4. Оформление заказа</h2>
        <p>
          Заказ товара осуществляется путем добавления товаров в корзину и заполнения формы заказа.
          После оформления заказа с Пользователем связывается менеджер для подтверждения заказа.
        </p>
        <p>
          Цены на товары указаны в российских рублях и включают НДС. Компания оставляет за собой
          право изменять цены без предварительного уведомления.
        </p>

        <h2>5. Доставка и оплата</h2>
        <p>
          Доставка товаров осуществляется в соответствии с условиями, указанными на странице
          «Доставка и оплата». Способы оплаты включают наличный и безналичный расчет.
        </p>

        <h2>6. Гарантии и возврат</h2>
        <p>
          На все товары предоставляется гарантия производителя. Условия возврата товара описаны на
          странице «Гарантия» и «Возврат товара».
        </p>

        <h2>7. Интеллектуальная собственность</h2>
        <p>
          Все материалы сайта, включая тексты, изображения, логотипы, товарные знаки и программный
          код, являются объектами интеллектуальной собственности и защищены законодательством РФ.
        </p>
        <p>
          Запрещается копирование, воспроизведение или использование материалов сайта без
          письменного согласия Компании.
        </p>

        <h2>8. Ограничение ответственности</h2>
        <p>Компания не несет ответственности за:</p>
        <ul>
          <li>Временную недоступность сайта</li>
          <li>Действия третьих лиц</li>
          <li>Ущерб, причиненный в результате использования информации с сайта</li>
          <li>Точность информации, предоставленной третьими лицами</li>
        </ul>

        <h2>9. Обработка персональных данных</h2>
        <p>
          Обработка персональных данных Пользователя осуществляется в соответствии с Политикой
          конфиденциальности, доступной по адресу <router-link to="/privacy">/privacy</router-link>.
        </p>

        <h2>10. Запреты</h2>
        <p>Пользователю запрещается:</p>
        <ul>
          <li>Использовать сайт в противоправных целях</li>
          <li>Распространять вредоносное программное обеспечение</li>
          <li>Нарушать работу сайта</li>
          <li>Собирать информацию о других пользователях</li>
          <li>Публиковать оскорбительный или незаконный контент</li>
        </ul>

        <h2>11. Изменение условий</h2>
        <p>
          Компания оставляет за собой право изменять условия настоящего Соглашения в любое время.
          Изменения вступают в силу с момента их публикации на сайте.
        </p>

        <h2>12. Разрешение споров</h2>
        <p>
          Все споры разрешаются путем переговоров. При недостижении согласия споры передаются на
          рассмотрение в суд по месту нахождения Компании.
        </p>

        <h2>13. Контактная информация</h2>
        <p>По всем вопросам, связанным с использованием сайта, вы можете обратиться к нам:</p>
        <div class="contact-info">
          <p><strong>ООО «Старт33»</strong></p>
          <p>Адрес: г. Владимир, ул. Автозаводская, 15</p>
          <p>Телефон: <a href="tel:+74922123456">+7 (4922) 12-34-56</a></p>
          <p>Email: <a href="mailto:info@start33.ru">info@start33.ru</a></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Terms page component
</script>

<style lang="scss" scoped>
.terms-page {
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

.update-date {
  padding: var(--spacing-3) var(--spacing-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-6);
}

.contact-info {
  padding: var(--spacing-4);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  margin-top: var(--spacing-4);

  p {
    margin-bottom: var(--spacing-2);

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
