import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/HomeView.vue') },
  { path: '/catalog', name: 'Catalog', component: () => import('../views/CatalogView.vue') },
  { path: '/product/:id', name: 'Product', component: () => import('../views/ProductView.vue') },
  { path: '/cart', name: 'Cart', component: () => import('../views/CartView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue') },
  { path: '/register', name: 'Register', component: () => import('../views/RegisterView.vue') },
  { path: '/about', name: 'About', component: () => import('../views/AboutView.vue') },
  { path: '/delivery', name: 'Delivery', component: () => import('../views/DeliveryView.vue') },
  { path: '/warranty', name: 'Warranty', component: () => import('../views/WarrantyView.vue') },
  { path: '/returns', name: 'Returns', component: () => import('../views/ReturnsView.vue') },
  { path: '/contacts', name: 'Contacts', component: () => import('../views/ContactsView.vue') },
  { path: '/privacy', name: 'Privacy', component: () => import('../views/PrivacyView.vue') },
  { path: '/terms', name: 'Terms', component: () => import('../views/TermsView.vue') },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
