import { OrderModel } from '../models/order.model.js';
import { ProductModel } from '../models/product.model.js';
import type {
  CreateOrderDto,
  UpdateOrderStatusDto,
  Order,
  PaginatedResponse,
} from '@start33/shared-types';

export class OrdersService {
  static async findByUserId(userId: string): Promise<Order[]> {
    const orders = await OrderModel.find({ userId }).sort({ createdAt: -1 }).lean();
    return orders.map((o) => ({ ...o, _id: o._id.toString() })) as Order[];
  }

  static async findAll(page = 1, limit = 10): Promise<PaginatedResponse<Order>> {
    const total = await OrderModel.countDocuments();
    const totalPages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;

    const orders = await OrderModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean();

    return {
      data: orders.map((o) => ({ ...o, _id: o._id.toString() })) as Order[],
      total,
      page,
      limit,
      totalPages,
    };
  }

  static async findById(id: string): Promise<Order | null> {
    const order = await OrderModel.findById(id).lean();
    if (!order) return null;
    return { ...order, _id: order._id.toString() } as Order;
  }

  static async create(userId: string, data: CreateOrderDto): Promise<Order> {
    // Получаем информацию о товарах и рассчитываем общую сумму
    const items = await Promise.all(
      data.items.map(async (item) => {
        const product = await ProductModel.findById(item.productId);
        if (!product) {
          throw new Error(`Товар с ID ${item.productId} не найден`);
        }
        if (product.stock < item.quantity) {
          throw new Error(`Недостаточно товара "${product.name}" на складе`);
        }
        return {
          productId: item.productId,
          productName: product.name,
          price: product.price,
          quantity: item.quantity,
        };
      }),
    );

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Уменьшаем количество товаров на складе
    await Promise.all(
      data.items.map(async (item) => {
        await ProductModel.findByIdAndUpdate(item.productId, {
          $inc: { stock: -item.quantity },
        });
      }),
    );

    const order = await OrderModel.create({
      userId,
      items,
      totalAmount,
      shippingAddress: data.shippingAddress,
    });

    return { ...order.toObject(), _id: order._id.toString() } as Order;
  }

  static async updateStatus(id: string, data: UpdateOrderStatusDto): Promise<Order | null> {
    const order = await OrderModel.findByIdAndUpdate(
      id,
      { status: data.status },
      { new: true },
    ).lean();
    if (!order) return null;
    return { ...order, _id: order._id.toString() } as Order;
  }
}
