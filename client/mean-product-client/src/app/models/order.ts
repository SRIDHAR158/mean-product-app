export interface Order {
  _id?: string;
  orderId?: string;
  userId: number;
  productIds: string[];
  totalAmount: number;
}