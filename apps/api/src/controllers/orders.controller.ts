import { FastifyRequest, FastifyReply } from 'fastify';
import { OrdersService } from '../services/orders.service.js';
import type { UpdateOrderStatusDto, CreateOrderDto } from '@start33/shared-types';
import type { AuthUser } from '../middleware/auth.js';

export class OrdersController {
  static async create(request: FastifyRequest, reply: FastifyReply) {
    const authUser = (request as FastifyRequest & { user: AuthUser }).user;
    const body = request.body as CreateOrderDto;
    const order = await OrdersService.create(authUser.userId, body);
    return reply.status(201).send(order);
  }

  static async getAll(request: FastifyRequest, reply: FastifyReply) {
    const query = request.query as { page?: string; limit?: string };
    const page = parseInt(query.page || '1', 10);
    const limit = parseInt(query.limit || '10', 10);
    const result = await OrdersService.findAll(page, limit);
    return reply.send(result);
  }

  static async getOne(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const order = await OrdersService.findById(id);
    if (!order) {
      return reply.status(404).send({ message: 'Заказ не найден' });
    }
    return reply.send(order);
  }

  static async updateStatus(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const body = request.body as UpdateOrderStatusDto;
    const order = await OrdersService.updateStatus(id, body);
    if (!order) {
      return reply.status(404).send({ message: 'Заказ не найден' });
    }
    return reply.send(order);
  }
}
