import { FastifyRequest, FastifyReply } from 'fastify';
import { CategoriesService } from '../services/categories.service.js';
import type { CreateCategoryDto, UpdateCategoryDto } from '@start33/shared-types';

export class CategoriesController {
  static async getAll(request: FastifyRequest, reply: FastifyReply) {
    const categories = await CategoriesService.findAll();
    return reply.send(categories);
  }

  static async getOne(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const category = await CategoriesService.findById(id);
    if (!category) {
      return reply.status(404).send({ message: 'Категория не найдена' });
    }
    return reply.send(category);
  }

  static async create(request: FastifyRequest, reply: FastifyReply) {
    const body = request.body as CreateCategoryDto;
    const category = await CategoriesService.create(body);
    return reply.status(201).send(category);
  }

  static async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const body = request.body as UpdateCategoryDto;
    const category = await CategoriesService.update(id, body);
    if (!category) {
      return reply.status(404).send({ message: 'Категория не найдена' });
    }
    return reply.send(category);
  }

  static async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const deleted = await CategoriesService.delete(id);
    if (!deleted) {
      return reply.status(404).send({ message: 'Категория не найдена' });
    }
    return reply.status(204).send();
  }
}
