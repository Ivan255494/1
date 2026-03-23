import { FastifyInstance } from 'fastify';
import { AuthController } from '../controllers/auth.controller.js';
import { ProductsController } from '../controllers/products.controller.js';
import { CategoriesController } from '../controllers/categories.controller.js';
import { OrdersController } from '../controllers/orders.controller.js';
import { UsersController } from '../controllers/users.controller.js';
import { authMiddleware, requireAdmin } from '../middleware/auth.js';

export async function routes(app: FastifyInstance) {
  // Auth routes
  app.post('/api/auth/register', AuthController.register);
  app.post('/api/auth/login', AuthController.login);
  app.post('/api/auth/admin-login', AuthController.loginAdmin);
  app.get('/api/auth/profile', { preHandler: authMiddleware }, AuthController.getProfile);

  // Products routes (public)
  app.get('/api/products', ProductsController.getAll);
  app.get('/api/products/:id', ProductsController.getOne);

  // Products routes (admin only)
  app.post(
    '/api/products',
    { preHandler: [authMiddleware, requireAdmin] },
    ProductsController.create,
  );
  app.put(
    '/api/products/:id',
    { preHandler: [authMiddleware, requireAdmin] },
    ProductsController.update,
  );
  app.delete(
    '/api/products/:id',
    { preHandler: [authMiddleware, requireAdmin] },
    ProductsController.delete,
  );

  // Categories routes (public)
  app.get('/api/categories', CategoriesController.getAll);
  app.get('/api/categories/:id', CategoriesController.getOne);

  // Categories routes (admin only)
  app.post(
    '/api/categories',
    { preHandler: [authMiddleware, requireAdmin] },
    CategoriesController.create,
  );
  app.put(
    '/api/categories/:id',
    { preHandler: [authMiddleware, requireAdmin] },
    CategoriesController.update,
  );
  app.delete(
    '/api/categories/:id',
    { preHandler: [authMiddleware, requireAdmin] },
    CategoriesController.delete,
  );

  // Orders routes (authenticated users)
  app.post('/api/orders', { preHandler: authMiddleware }, OrdersController.create);

  // Orders routes (admin only)
  app.get('/api/orders', { preHandler: [authMiddleware, requireAdmin] }, OrdersController.getAll);
  app.get(
    '/api/orders/:id',
    { preHandler: [authMiddleware, requireAdmin] },
    OrdersController.getOne,
  );
  app.put(
    '/api/orders/:id/status',
    { preHandler: [authMiddleware, requireAdmin] },
    OrdersController.updateStatus,
  );

  // Users routes (admin only)
  app.get('/api/users', { preHandler: [authMiddleware, requireAdmin] }, UsersController.getAll);
  app.get('/api/users/:id', { preHandler: [authMiddleware, requireAdmin] }, UsersController.getOne);
  app.put(
    '/api/users/:id/role',
    { preHandler: [authMiddleware, requireAdmin] },
    UsersController.updateRole,
  );
  app.get(
    '/api/users/online',
    { preHandler: [authMiddleware, requireAdmin] },
    UsersController.getOnlineUsers,
  );

  // Online status routes (authenticated users)
  app.put(
    '/api/users/:id/online-status',
    { preHandler: authMiddleware },
    UsersController.updateOnlineStatus,
  );
}
