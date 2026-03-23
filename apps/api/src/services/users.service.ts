import { UserModel } from '../models/user.model.js';
import type { UserWithoutPassword, PaginatedResponse } from '@start33/shared-types';

export class UsersService {
  static async findAll(page = 1, limit = 10): Promise<PaginatedResponse<UserWithoutPassword>> {
    const total = await UserModel.countDocuments();
    const totalPages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;

    const users = await UserModel.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return {
      data: users.map((u) => ({ ...u, _id: u._id.toString() })) as UserWithoutPassword[],
      total,
      page,
      limit,
      totalPages,
    };
  }

  static async findById(id: string): Promise<UserWithoutPassword | null> {
    const user = await UserModel.findById(id).select('-password').lean();
    if (!user) return null;
    return { ...user, _id: user._id.toString() } as UserWithoutPassword;
  }

  static async updateRole(
    id: string,
    role: 'admin' | 'customer',
  ): Promise<UserWithoutPassword | null> {
    const user = await UserModel.findByIdAndUpdate(id, { role }, { new: true })
      .select('-password')
      .lean();
    if (!user) return null;
    return { ...user, _id: user._id.toString() } as UserWithoutPassword;
  }

  static async updateOnlineStatus(
    id: string,
    isOnline: boolean,
  ): Promise<UserWithoutPassword | null> {
    const user = await UserModel.findByIdAndUpdate(
      id,
      { isOnline, lastSeen: new Date() },
      { new: true },
    )
      .select('-password')
      .lean();
    if (!user) return null;
    return { ...user, _id: user._id.toString() } as UserWithoutPassword;
  }

  static async getOnlineUsers(): Promise<UserWithoutPassword[]> {
    const users = await UserModel.find({ isOnline: true })
      .select('-password')
      .sort({ lastSeen: -1 })
      .lean();
    return users.map((u) => ({ ...u, _id: u._id.toString() })) as UserWithoutPassword[];
  }
}
