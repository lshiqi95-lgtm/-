import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Search,
  CheckCircle2,
  XCircle,
  RefreshCw
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import AdminLayout from "@/components/AdminLayout";
import { clearAllData } from "@/lib/store";

interface Order {
  id: string;
  items: any[];
  customer: {
    name: string;
    phone: string;
    note?: string;
  };
  total: number;
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] =
    useState<"all" | "pending" | "completed" | "cancelled">("all");
  const [search, setSearch] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      setLocation("/admin/login");
      return;
    }
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const updateOrderStatus = (
    orderId: string,
    status: "pending" | "completed" | "cancelled"
  ) => {
    const newOrders = orders.map(order =>
      order.id === orderId ? { ...order, status } : order
    );
    setOrders(newOrders);
    localStorage.setItem("orders", JSON.stringify(newOrders));
    toast.success(`订单状态已更新`);
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "待处理";
      case "completed":
        return "已完成";
      case "cancelled":
        return "已取消";
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "";
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchFilter = filter === "all" || order.status === filter;
    const matchSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.phone.includes(search);
    return matchFilter && matchSearch;
  });

  return (
    <AdminLayout title="订单概览">
      <div className="space-y-6">

        {/* 顶部操作区 */}
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">订单管理</h1>
            <p className="text-sm text-muted-foreground">
              今日订单与状态总览
            </p >
          </div>

          <div className="flex gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="订单号 / 姓名 / 电话"
                className="pl-9 bg-white"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={loadOrders}>
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirm("确认清空所有测试数据？此操作不可恢复")) {
                  clearAllData();
                  toast.success("所有测试数据已清空，请刷新页面");
                  setOrders([]);
                }
              }}
            >
              清空测试数据
            </Button>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border">
            <div className="text-sm text-muted-foreground mb-1">
              今日订单数
            </div>
            <div className="text-3xl font-bold">{orders.length}</div>
          </div>

          <div className="bg-white p-5 rounded-xl border">
            <div className="text-sm text-muted-foreground mb-1">
              待处理订单
            </div>
            <div className="text-3xl font-bold text-yellow-600">
              {orders.filter(o => o.status === "pending").length}
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border">
            <div className="text-sm text-muted-foreground mb-1">
              今日营收
            </div>
            <div className="text-3xl font-bold text-primary">
              ฿
              {orders
                .filter(o => o.status !== "cancelled")
                .reduce((sum, o) => sum + o.total, 0)
                .toFixed(2)}
            </div>
          </div>
        </div>

        {/* 状态筛选 */}
        <div className="flex gap-2 overflow-x-auto">
          {[
            { value: "all", label: "全部" },
            { value: "pending", label: "待处理" },
            { value: "completed", label: "已完成" },
            { value: "cancelled", label: "已取消" }
          ].map(opt => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value as any)}
              className={cn(
                "px-4 py-2 rounded-full text-sm border",
                filter === opt.value
                  ? "bg-primary text-white"
                  : "bg-white text-muted-foreground"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* 订单表格 */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>订单号</TableHead>
                <TableHead>客户</TableHead>
                <TableHead>商品</TableHead>
                <TableHead className="text-right">金额</TableHead>
                <TableHead className="text-center">状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-12 text-muted-foreground"
                  >
                    暂无订单
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrders.map(order => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="font-medium">{order.id}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(order.createdAt).toLocaleString()}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>{order.customer.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {order.customer.phone}
                      </div>
                    </TableCell>

                    <TableCell>
                      {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="text-sm">
                          {item.name} × {item.quantity}
                        </div>
                      ))}
                    </TableCell>

                    <TableCell className="text-right font-bold">
                      ฿{order.total.toFixed(2)}
                    </TableCell>

                    <TableCell className="text-center">
                      <Badge
                        variant="outline"
                        className={getStatusColor(order.status)}
                      >
                        {getStatusText(order.status)}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      {order.status === "pending" && (
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              updateOrderStatus(order.id, "completed")
                            }
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              updateOrderStatus(order.id, "cancelled")
                            }
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
}
