import { UserModel, UserDocument } from '../models/user.model.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import type {
  LoginDto,
  RegisterDto,
  AuthResponse,
  UserWithoutPassword,
} from '@start33/shared-types';

export class AuthService {
  static async register(data: RegisterDto): Promise<AuthResponse> {
    const existingUser = await UserModel.findOne({ email: data.email });
    if (existingUser) {
      throw new Error('Пользователь с таким email уже существует');
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await UserModel.create({
      ...data,
      password: hashedPassword,
    });

    const token = this.generateToken(user._id.toString());
    const userWithoutPassword = this.excludePassword(user);

    return { user: userWithoutPassword, token };
  }

  static async login(data: LoginDto): Promise<AuthResponse> {
    const user = await UserModel.findOne({ email: data.email });
    if (!user) {
      throw new Error('Неверный email или пароль');
    }

    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Неверный email или пароль');
    }

    const token = this.generateToken(user._id.toString());
    const userWithoutPassword = this.excludePassword(user);

    return { user: userWithoutPassword, token };
  }

  static async loginAdmin(data: LoginDto): Promise<AuthResponse> {
    const user = await UserModel.findOne({ email: data.email });
    if (!user) {
      throw new Error('Неверный email или пароль');
    }

    if (user.role !== 'admin') {
      throw new Error('Доступ запрещен. Требуются права администратора');
    }

    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Неверный email или пароль');
    }

    const token = this.generateToken(user._id.toString());
    const userWithoutPassword = this.excludePassword(user);

    return { user: userWithoutPassword, token };
  }

  static async getProfile(userId: string): Promise<UserWithoutPassword> {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new Error('Пользователь не найден');
    }
    return this.excludePassword(user);
  }

  private static generateToken(userId: string): string {
    // Используем простой JWT токен для учебного проекта
    const payload = { userId, exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60 };
    return Buffer.from(JSON.stringify(payload)).toString('base64');
  }

  private static excludePassword(user: UserDocument): UserWithoutPassword {
    const userObj = user.toObject();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = userObj;
    return {
      _id: userObj._id.toString(),
      email: userWithoutPassword.email,
      firstName: userWithoutPassword.firstName,
      lastName: userWithoutPassword.lastName,
      role: userWithoutPassword.role,
      createdAt: userWithoutPassword.createdAt,
      updatedAt: userWithoutPassword.updatedAt,
    };
  }
}
