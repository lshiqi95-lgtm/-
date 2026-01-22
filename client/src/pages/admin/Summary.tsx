import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  RefreshCw,
  Printer,
  Calendar,
  Package
} from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { mockOrders, Order } from "@/data/mockData";
import { products } from "@/data/products";

interface ProductSummary {
  id: string;
  name: string;
  totalBoxes: number;
  itemsPerBox: number;
  totalItems: number;
  freshCount: number;
  frozenCount: number;
}

export default function AdminSummary() {
  const [summary, setSummary] = useState<ProductSummary[]>([]);
  const [todayOrdersCount, setTodayOrdersCount] = useState(0);

  useEffect(() => {
    calculateSummary();
  }, []);

  const calculateSummary = () => {
    const savedOrders = localStorage.getItem('orders');
    const allOrders: Order[] = savedOrders ? JSON.parse(savedOrders) : mockOrders;

    // 筛选今日订单
    const today = new Date().toDateString();
    const todayOrders = allOrders.filter(order => 
      new Date(order.createdAt).toDateString() === today &&
      order.status !== 'cancelled'
    );

    setTodayOrdersCount(todayOrders.length);

    // 汇总产品数据
    const summaryMap = new Map<string, ProductSummary>();

    // 初始化所有产品
    products.forEach(product => {
      summaryMap.set(product.id, {
        id: product.id,
        name: product.name,
        totalBoxes: 0,
        itemsPerBox: product.itemsPerBox || 1,
        totalItems: 0,
        freshCount: 0,
        frozenCount: 0
      });
    });

    // 累加订单数据
    todayOrders.forEach(order => {
      order.items.forEach(item => {
        const productSummary = summaryMap.get(item.productId);
        if (productSummary) {
          productSummary.totalBoxes += item.quantity;
          if (item.type === 'fresh') {
            productSummary.freshCount += item.quantity;
          } else {
            productSummary.frozenCount += item.quantity;
          }
        }
      });
    });

    // 计算总个数并转换为数组
    const summaryList = Array.from(summaryMap.values())
      .map(item => ({
        ...item,
        totalItems: item.totalBoxes * item.itemsPerBox
      }))
      .filter(item => item.totalBoxes > 0) // 只显示有销量的产品
      .sort((a, b) => b.totalBoxes - a.totalBoxes); // 按销量排序

    setSummary(summaryList);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AdminLayout title="生产汇总">
      <div className="space-y-6 print:p-0">
        <div className="flex justify-between items-center print:hidden">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{new Date().toLocaleDateString()}</span>
            <span className="mx-2">|</span>
            <span>今日订单数: {todayOrdersCount}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={calculateSummary}>
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新
            </Button>
            <Button onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              打印汇总单
            </Button>
          </div>
        </div>

        {/* 打印头部 */}
        <div className="hidden print:block mb-8 text-center">
          <h1 className="text-2xl font-bold mb-2">维恩面点坊 - 每日生产汇总单</h1>
          <p className="text-sm text-gray-500">
            日期: {new Date().toLocaleDateString()} | 订单数: {todayOrdersCount}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden print:border-none print:shadow-none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">产品名称</TableHead>
                <TableHead className="text-center">每盒规格</TableHead>
                <TableHead className="text-center">现做 (盒)</TableHead>
                <TableHead className="text-center">冷冻 (盒)</TableHead>
                <TableHead className="text-center font-bold bg-secondary/20">总盒数</TableHead>
                <TableHead className="text-right font-bold bg-primary/5">总个数 (个)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {summary.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    今日暂无订单数据
                  </TableCell>
                </TableRow>
              ) : (
                summary.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        {item.name}
                      </div>
                    </TableCell>
                    <TableCell className="text-center text-muted-foreground">
                      {item.itemsPerBox} 个/盒
                    </TableCell>
                    <TableCell className="text-center">
                      {item.freshCount > 0 ? item.freshCount : '-'}
                    </TableCell>
                    <TableCell className="text-center">
                      {item.frozenCount > 0 ? item.frozenCount : '-'}
                    </TableCell>
                    <TableCell className="text-center font-bold bg-secondary/20">
                      {item.totalBoxes}
                    </TableCell>
                    <TableCell className="text-right font-bold text-primary bg-primary/5 text-lg">
                      {item.totalItems}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="text-sm text-blue-600 mb-1">总盒数</div>
            <div className="text-2xl font-bold text-blue-800">
              {summary.reduce((sum, item) => sum + item.totalBoxes, 0)}
            </div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
            <div className="text-sm text-orange-600 mb-1">总个数</div>
            <div className="text-2xl font-bold text-orange-800">
              {summary.reduce((sum, item) => sum + item.totalItems, 0)}
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <div className="text-sm text-green-600 mb-1">现做比例</div>
            <div className="text-2xl font-bold text-green-800">
              {Math.round(summary.reduce((sum, item) => sum + item.freshCount, 0) / summary.reduce((sum, item) => sum + item.totalBoxes, 0) * 100 || 0)}%
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
