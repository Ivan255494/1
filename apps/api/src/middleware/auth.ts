import { FastifyRequest, FastifyReply } from 'fastify';
import { UserModel } from '../models/user.model.js';

export interface AuthUser {
  userId: string;
  role: 'admin' | 'customer';
}

export async function authMiddleware(request: FastifyRequest, reply: FastifyReply) {
  try {
    const token = request.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return reply.status(401).send({ message: 'Токен не предоставлен' });
    }

    // Декодируем простой токен
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString()) as {
      userId: string;
      exp: number;
    };

    if (decoded.exp < Math.floor(Date.now() / 1000)) {
      return reply.status(401).send({ message: 'Токен истек' });
    }

    const user = await UserModel.findById(decoded.userId);

    if (!user) {
      return reply.status(401).send({ message: 'Пользователь не найден' });
    }

    (request as FastifyRequest & { user: AuthUser }).user = {
      userId: user._id.toString(),
      role: user.role,
    };
  } catch {
    return reply.status(401).send({ message: 'Недействительный токен' });
  }
}

export function requireAdmin(request: FastifyRequest, reply: FastifyReply) {
  const authUser = (request as FastifyRequest & { user?: AuthUser }).user;
  if (authUser?.role !== 'admin') {
    return reply.status(403).send({ message: 'Доступ запрещен. Требуются права администратора' });
  }
}
