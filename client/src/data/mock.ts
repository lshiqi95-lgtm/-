import { addDays, subDays, format } from "date-fns";

// 类型定义
export interface MockProduct {
  id: string;
  name: string;
  price: number;
  unit: string;
  perBox: number;
  category: string;
  status: string;
}

export interface MockOrder {
  id: string;
  customer: { name: string; phone: string; address: string };
  items: { productId: string; name: string; price: number; quantity: number; type: string }[];
  total: number;
  status: string;
  createdAt: string;
  paymentStatus: string;
}

export interface MockLoss {
  id: string;
  date: string;
  orderId: string;
  reason: string;
  product: string;
  quantity: number;
  unitCost: number;
}

export interface MockInventoryItem {
  id: string;
  name: string;
  purchased: number;
  used: number;
}

export interface MockCost {
  id: string;
  item: string;
  amount: number;
  date: string;
  type: string;
}

// 产品数据（包含盒装规则）
export const mockProducts: MockProduct[] = [];

// 订单数据
const today = new Date();
const yesterday = subDays(today, 1);

export const mockOrders: MockOrder[] = [];

// 损耗记录
export const mockLosses: MockLoss[] = [];

// 库存数据
export const mockInventory: MockInventoryItem[] = [];

// 成本数据
export const mockCosts: MockCost[] = [];
