import { Address } from '../models/order';
export interface CreateOrderDto {
  items: {
    productId: string;
    quantity: number;
  }[];
  shippingAddress: Address;
}
export interface UpdateOrderStatusDto {
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}
//# sourceMappingURL=order.dto.d.ts.map
