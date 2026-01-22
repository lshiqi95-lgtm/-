import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const menuItems = [
  { label: "订单概览", path: "/admin/dashboard" },
  { label: "订单列表", path: "/admin/orders" },
  { label: "当日汇总", path: "/admin/summary" },
  { label: "历史订单", path: "/admin/history" },
  { label: "损耗记录", path: "/admin/losses" },
  { label: "产品管理", path: "/admin/products" },
  { label: "库存管理", path: "/admin/inventory" },
  { label: "成本管理", path: "/admin/costs" },
  { label: "利润统计", path: "/admin/profit" },
];

export default function AdminLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [location] = useLocation();

  return (
    <div className="flex min-h-screen bg-muted/40">
      {/* 左侧菜单 */}
      <aside className="w-64 bg-white border-r border-border px-4 py-6">
        <div className="font-bold text-lg mb-6">
          维恩面点坊 · 管理后台
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Link key={item.path} href={item.path} className={cn(
              "block px-4 py-2 rounded-lg text-sm transition",
              location === item.path
                ? "bg-primary text-white"
                : "text-muted-foreground hover:bg-muted"
            )}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 p-6">
        <h1 className="text-xl font-bold mb-4">{title}</h1>
        {children}
      </main>
    </div>
  );
}
