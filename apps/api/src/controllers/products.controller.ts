import { FastifyRequest, FastifyReply } from 'fastify';
import { ProductsService } from '../services/products.service.js';
import type { CreateProductDto, UpdateProductDto, ProductFilterDto } from '@start33/shared-types';

export class ProductsController {
  static async getAll(request: FastifyRequest, reply: FastifyReply) {
    const query = request.query as ProductFilterDto;
    const result = await ProductsService.findAll(query);
    return reply.send(result);
  }

  static async getOne(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const product = await ProductsService.findById(id);
    if (!product) {
      return reply.status(404).send({ message: 'Товар не найден' });
    }
    return reply.send(product);
  }

  static async create(request: FastifyRequest, reply: FastifyReply) {
    const body = request.body as CreateProductDto;
    const product = await ProductsService.create(body);
    return reply.status(201).send(product);
  }

  static async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const body = request.body as UpdateProductDto;
    const product = await ProductsService.update(id, body);
    if (!product) {
      return reply.status(404).send({ message: 'Товар не найден' });
    }
    return reply.send(product);
  }

  static async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const deleted = await ProductsService.delete(id);
    if (!deleted) {
      return reply.status(404).send({ message: 'Товар не найден' });
    }
    return reply.status(204).send();
  }
}
