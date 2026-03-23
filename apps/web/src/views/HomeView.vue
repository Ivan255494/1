<template>
  <div class="home">
    <!-- Hero секция -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">
              Автозапчасти для
              <span class="text-primary">вашего автомобиля</span>
            </h1>
            <p class="hero-description">
              Широкий выбор качественных запчастей, масел и аксессуаров. Доставка по Владимирской
              области. Гарантия на все товары.
            </p>
            <div class="hero-actions">
              <router-link to="/catalog" class="btn btn-primary btn-lg">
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
                Перейти в каталог
              </router-link>
              <a href="#features" class="btn btn-ghost btn-lg"> Узнать больше </a>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-image">
              <svg
                width="400"
                height="300"
                viewBox="0 0 400 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <!-- Машина -->
                <ellipse cx="200" cy="250" rx="150" ry="20" fill="var(--color-gray-200)" />
                <path
                  d="M80 200 L100 160 L300 160 L320 200 L320 230 L80 230 Z"
                  fill="var(--color-primary)"
                />
                <path d="M120 160 L140 120 L260 120 L280 160" fill="var(--color-primary-dark)" />
                <rect
                  x="145"
                  y="125"
                  width="40"
                  height="30"
                  rx="5"
                  fill="var(--color-info-light)"
                  opacity="0.7"
                />
                <rect
                  x="215"
                  y="125"
                  width="40"
                  height="30"
                  rx="5"
                  fill="var(--color-info-light)"
                  opacity="0.7"
                />
                <!-- Колеса -->
                <circle cx="130" cy="230" r="25" fill="var(--color-gray-800)" />
                <circle cx="130" cy="230" r="15" fill="var(--color-gray-600)" />
                <circle cx="270" cy="230" r="25" fill="var(--color-gray-800)" />
                <circle cx="270" cy="230" r="15" fill="var(--color-gray-600)" />
                <!-- Фары -->
                <rect x="85" y="190" width="15" height="10" rx="2" fill="var(--color-warning)" />
                <rect x="300" y="190" width="15" height="10" rx="2" fill="var(--color-danger)" />
                <!-- Запчасти вокруг -->
                <circle cx="50" cy="100" r="20" fill="var(--color-accent)" opacity="0.8" />
                <rect
                  x="340"
                  y="80"
                  width="40"
                  height="40"
                  rx="5"
                  fill="var(--color-secondary)"
                  opacity="0.8"
                />
                <path d="M360 60 L370 80 L350 80 Z" fill="var(--color-primary)" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Преимущества -->
    <section id="features" class="features section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Почему выбирают нас?</h2>
          <p class="section-description">
            Мы работаем для вас с 2010 года и знаем всё об автозапчастях. Наша миссия — обеспечить
            каждого автовладельца качественными запчастями по справедливым ценам с профессиональной
            консультацией.
          </p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3 class="feature-title">Гарантия качества</h3>
            <p class="feature-description">
              Все товары сертифицированы. Гарантия от 6 месяцев до 2 лет на все запчасти.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            </div>
            <h3 class="feature-title">Быстрая доставка</h3>
            <p class="feature-description">
              Доставка по Владимиру за 2 часа. По области — на следующий день.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <h3 class="feature-title">Лучшие цены</h3>
            <p class="feature-description">
              Прямые поставки от производителей. Никаких наценок посредников.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 class="feature-title">Опытные консультанты</h3>
            <p class="feature-description">
              Поможем подобрать запчасти для любой марки автомобиля.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Популярные категории -->
    <section class="categories section bg-secondary">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Популярные категории</h2>
          <p class="section-description">Широкий ассортимент запчастей для всех марок авто</p>
        </div>
        <div class="categories-grid">
          <router-link to="/catalog?category=engine" class="category-card">
            <div class="category-icon">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v6m0 6v10" />
                <path d="M1 12h6m6 0h10" />
              </svg>
            </div>
            <h3 class="category-title">Двигатель</h3>
            <p class="category-count">1 234 товара</p>
          </router-link>

          <router-link to="/catalog?category=suspension" class="category-card">
            <div class="category-icon">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 class="category-title">Подвеска</h3>
            <p class="category-count">856 товаров</p>
          </router-link>

          <router-link to="/catalog?category=brakes" class="category-card">
            <div class="category-icon">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <h3 class="category-title">Тормоза</h3>
            <p class="category-count">643 товара</p>
          </router-link>

          <router-link to="/catalog?category=oils" class="category-card">
            <div class="category-icon">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <h3 class="category-title">Масла</h3>
            <p class="category-count">421 товар</p>
          </router-link>
        </div>
        <div class="categories-cta">
          <router-link to="/catalog" class="btn btn-primary">
            Смотреть все категории
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA секция -->
    <section class="cta section">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Нужна помощь с выбором?</h2>
          <p class="cta-description">
            Наши специалисты готовы помочь вам подобрать нужные запчасти и ответить на все вопросы
          </p>
          <div class="cta-actions">
            <a href="tel:+74922123456" class="btn btn-primary btn-lg">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
              +7 (4922) 12-34-56
            </a>
            <a href="mailto:info@start33.ru" class="btn btn-outline btn-lg">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              info@start33.ru
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Home page component
</script>

<style lang="scss" scoped>
// Hero секция
.hero {
  background: var(--gradient-hero);
  color: white;
  padding: var(--spacing-20) 0;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-12);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
}

.hero-text {
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-extrabold);
  line-height: var(--line-height-tight);
  margin-bottom: var(--spacing-6);

  @media (min-width: 768px) {
    font-size: var(--font-size-5xl);
  }

  @media (min-width: 1024px) {
    font-size: var(--font-size-6xl);
  }
}

.text-primary {
  color: var(--color-primary-light);
}

.hero-description {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: var(--spacing-8);
  max-width: 500px;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);

  @media (min-width: 480px) {
    flex-direction: row;
  }

  .btn {
    .btn-ghost {
      color: white;
      border-color: rgba(255, 255, 255, 0.3);

      &:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.5);
      }
    }
  }
}

.hero-visual {
  position: relative;
  z-index: 1;
}

.hero-image {
  display: flex;
  justify-content: center;
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

// Секция преимуществ
.features {
  background: var(--color-surface);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-12);
}

.section-title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-4);

  @media (min-width: 768px) {
    font-size: var(--font-size-4xl);
  }
}

.section-description {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.feature-card {
  text-align: center;
  padding: var(--spacing-8);
  background: var(--color-surface);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--color-border);
  transition: all var(--transition-base);

  &:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-4px);
    border-color: var(--color-primary);
  }
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: rgba(230, 57, 70, 0.1);
  border-radius: var(--radius-xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.feature-title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-2);
}

.feature-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

// Категории
.categories {
  background: var(--color-bg-secondary);
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-8);
  background: var(--color-surface);
  border-radius: var(--radius-2xl);
  border: 1px solid var(--color-border);
  text-decoration: none;
  transition: all var(--transition-base);

  &:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-4px);
    border-color: var(--color-primary);

    .category-icon {
      background: var(--color-primary);
      color: white;
    }
  }
}

.category-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: rgba(230, 57, 70, 0.1);
  border-radius: var(--radius-xl);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
  transition: all var(--transition-base);
}

.category-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  margin-bottom: var(--spacing-1);
}

.category-count {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.categories-cta {
  text-align: center;
}

// CTA секция
.cta {
  background: var(--gradient-secondary);
  color: white;
}

.cta-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-4);

  @media (min-width: 768px) {
    font-size: var(--font-size-4xl);
  }
}

.cta-description {
  font-size: var(--font-size-lg);
  opacity: 0.9;
  margin-bottom: var(--spacing-8);
  line-height: var(--line-height-relaxed);
}

.cta-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);

  @media (min-width: 480px) {
    flex-direction: row;
    justify-content: center;
  }

  .btn-outline {
    color: white;
    border-color: rgba(255, 255, 255, 0.5);

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: white;
    }
  }
}
</style>
