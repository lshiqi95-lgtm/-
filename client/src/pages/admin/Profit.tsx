import AdminLayout from "@/components/AdminLayout";
import { getOrders, getCosts, getLosses } from "@/lib/store";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

export default function AdminProfit() {
  const orders = getOrders();
  const costs = getCosts();
  const losses = getLosses();

  const totalSales = orders.reduce((s: number, o: any) => s + o.total, 0);

  const lossCost = losses.reduce(
    (s: number, l: any) => s + l.quantity * l.unitCost,
    0
  );

  const otherCost = costs.reduce((s: number, c: any) => s + c.amount, 0);

  const totalCost = lossCost + otherCost;
  const profit = totalSales - totalCost;

  return (
    <AdminLayout title="利润统计">
      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl border">
          <TrendingUp className="text-green-600 mb-2" />
          <div className="text-sm">销售额</div>
          <div className="text-2xl font-bold">฿{totalSales}</div>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <TrendingDown className="text-red-600 mb-2" />
          <div className="text-sm">总成本</div>
          <div className="text-2xl font-bold">฿{totalCost}</div>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <DollarSign className="text-blue-600 mb-2" />
          <div className="text-sm">净利润</div>
          <div className={`text-2xl font-bold ${profit >= 0 ? "text-blue-600" : "text-red-600"}`}>
            ฿{profit}
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
