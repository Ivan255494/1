import { FastifyRequest, FastifyReply } from 'fastify';
import { UsersService } from '../services/users.service.js';

export class UsersController {
  static async getAll(request: FastifyRequest, reply: FastifyReply) {
    const query = request.query as { page?: string; limit?: string };
    const page = parseInt(query.page || '1', 10);
    const limit = parseInt(query.limit || '10', 10);
    const result = await UsersService.findAll(page, limit);
    return reply.send(result);
  }

  static async getOne(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const user = await UsersService.findById(id);
    if (!user) {
      return reply.status(404).send({ message: 'Пользователь не найден' });
    }
    return reply.send(user);
  }

  static async updateRole(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const body = request.body as { role: 'admin' | 'customer' };
    const user = await UsersService.updateRole(id, body.role);
    if (!user) {
      return reply.status(404).send({ message: 'Пользователь не найден' });
    }
    return reply.send(user);
  }

  static async updateOnlineStatus(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const body = request.body as { isOnline: boolean };
    const user = await UsersService.updateOnlineStatus(id, body.isOnline);
    if (!user) {
      return reply.status(404).send({ message: 'Пользователь не найден' });
    }
    return reply.send(user);
  }

  static async getOnlineUsers(request: FastifyRequest, reply: FastifyReply) {
    const users = await UsersService.getOnlineUsers();
    return reply.send(users);
  }
}
