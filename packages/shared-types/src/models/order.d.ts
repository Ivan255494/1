export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';
export interface Address {
  street: string;
  city: string;
  zipCode: string;
  country: string;
}
export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}
export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: Address;
  createdAt: Date;
  updatedAt: Date;
}
export interface CartItem {
  productId: string;
  quantity: number;
}
//# sourceMappingURL=order.d.ts.map
