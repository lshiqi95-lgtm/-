// src/lib/store.ts
import { Order, mockOrders, mockLosses } from "@/data/mockData";

/* ===== Orders ===== */
export function getOrders(): Order[] {
  const raw = localStorage.getItem("orders");
  if (raw) return JSON.parse(raw);
  localStorage.setItem("orders", JSON.stringify(mockOrders));
  return mockOrders;
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem("orders", JSON.stringify(orders));
}

/* ===== Losses ===== */
export function getLosses() {
  const raw = localStorage.getItem("losses");
  if (raw) return JSON.parse(raw);
  localStorage.setItem("losses", JSON.stringify(mockLosses));
  return mockLosses;
}

/* ===== Costs ===== */
export type CostItem = {
  id: string;
  name: string;
  amount: number;
  type: "material" | "equipment" | "other" | "loss";
  date: string;
};

export function getCosts(): CostItem[] {
  const raw = localStorage.getItem("costs");
  if (raw) return JSON.parse(raw);
  localStorage.setItem("costs", JSON.stringify([]));
  return [];
}

export function saveCosts(costs: CostItem[]) {
  localStorage.setItem("costs", JSON.stringify(costs));
}
export function clearAllData() {
  localStorage.removeItem("orders");
  localStorage.removeItem("costs");
  localStorage.removeItem("losses");
  localStorage.removeItem("inventory");
}
