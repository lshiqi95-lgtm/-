import { Product } from "@/components/ProductCard";

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  type: 'fresh' | 'frozen';
}

export interface Order {
  id: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    note?: string;
  };
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'delivering' | 'completed' | 'cancelled' | 'paid' | 'unpaid';
  createdAt: string;
}

// 生成过去7天的日期字符串
const getDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

export const mockOrders: Order[] = [];

export interface LossItem {
  id: string;
  date: string;
  orderId?: string;
  product: string;
  reason: string;
  quantity: number;
  unitCost: number;
}

export const mockLosses: LossItem[] = [];
