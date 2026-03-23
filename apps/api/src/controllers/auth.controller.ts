import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/auth.service.js';
import type { LoginDto, RegisterDto } from '@start33/shared-types';
import { AuthUser } from '../middleware/auth.js';

export class AuthController {
  static async register(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = request.body as RegisterDto;
      const result = await AuthService.register(body);
      return reply.status(201).send(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ошибка регистрации';
      return reply.status(400).send({ message });
    }
  }

  static async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = request.body as LoginDto;
      const result = await AuthService.login(body);
      return reply.send(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ошибка авторизации';
      return reply.status(401).send({ message });
    }
  }

  static async loginAdmin(request: FastifyRequest, reply: FastifyReply) {
    try {
      const body = request.body as LoginDto;
      const result = await AuthService.loginAdmin(body);
      return reply.send(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ошибка авторизации';
      return reply.status(401).send({ message });
    }
  }

  static async getProfile(request: FastifyRequest, reply: FastifyReply) {
    try {
      const authUser = (request as FastifyRequest & { user?: AuthUser }).user;
      if (!authUser?.userId) {
        return reply.status(401).send({ message: 'Пользователь не авторизован' });
      }
      const user = await AuthService.getProfile(authUser.userId);
      return reply.send(user);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Пользователь не найден';
      return reply.status(404).send({ message });
    }
  }
}
