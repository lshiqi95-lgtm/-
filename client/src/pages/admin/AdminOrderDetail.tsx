import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Minus, 
  Trash2, 
  User, 
  Phone, 
  MapPin, 
  Clock,
  ShoppingBag
} from "lucide-react";
import { toast } from "sonner";
import { mockOrders, Order, OrderItem } from "@/data/mockData";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

export default function AdminOrderDetail() {
  const [, params] = useRoute("/admin/orders/:id");
  const [, setLocation] = useLocation();
  const [order, setOrder] = useState<Order | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  useEffect(() => {
    // 模拟从 API 获取订单详情
    // 实际项目中应从后端获取，这里优先从 localStorage 读取，如果没有则从 mockData 读取
    const savedOrders = localStorage.getItem('orders');
    let foundOrder: Order | undefined;

    if (savedOrders) {
      const orders: Order[] = JSON.parse(savedOrders);
      foundOrder = orders.find(o => o.id === params?.id);
    }

    if (!foundOrder) {
      foundOrder = mockOrders.find(o => o.id === params?.id);
    }

    if (foundOrder) {
      setOrder(foundOrder);
    } else {
      toast.error("未找到订单");
      setLocation("/admin/orders");
    }
  }, [params?.id, setLocation]);

  const handleSave = () => {
    if (!order) return;
    
    // 更新 localStorage
    const savedOrders = localStorage.getItem('orders');
    let orders: Order[] = savedOrders ? JSON.parse(savedOrders) : [...mockOrders];
    
    const index = orders.findIndex(o => o.id === order.id);
    if (index !== -1) {
      orders[index] = order;
    } else {
      orders.push(order);
    }
    
    localStorage.setItem('orders', JSON.stringify(orders));
    toast.success("订单已保存");
    setIsEditing(false);
  };

  const updateItemQuantity = (index: number, delta: number) => {
    if (!order) return;
    const newItems = [...order.items];
    const item = newItems[index];
    const newQuantity = item.quantity + delta;

    if (newQuantity > 0) {
      item.quantity = newQuantity;
      const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      setOrder({ ...order, items: newItems, total: newTotal });
    }
  };

  const removeItem = (index: number) => {
    if (!order) return;
    const newItems = order.items.filter((_, i) => i !== index);
    const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setOrder({ ...order, items: newItems, total: newTotal });
  };

  const addItem = (productId: string, type: 'fresh' | 'frozen') => {
    if (!order) return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const newItem: OrderItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      type
    };

    const newItems = [...order.items, newItem];
    const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setOrder({ ...order, items: newItems, total: newTotal });
    setIsAddProductOpen(false);
    toast.success("已添加产品");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing': return <Badge className="bg-blue-500">制作中</Badge>;
      case 'delivering': return <Badge className="bg-yellow-500">配送中</Badge>;
      case 'paid': return <Badge className="bg-green-500">已付款</Badge>;
      case 'unpaid': return <Badge className="bg-red-500">未付款</Badge>;
      case 'completed': return <Badge className="bg-gray-500">已完成</Badge>;
      case 'cancelled': return <Badge variant="destructive">已取消</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (!order) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/admin/orders")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-serif font-bold flex items-center gap-3">
              订单详情
              {getStatusBadge(order.status)}
            </h1>
            <p className="text-muted-foreground text-sm">订单号: {order.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>取消</Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                保存修改
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>修改订单</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 客户信息 */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <h2 className="font-serif font-bold text-lg mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              客户信息
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground">姓名</label>
                <div className="font-medium">{order.customer.name}</div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">电话</label>
                <div className="font-medium flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  {order.customer.phone}
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">地址</label>
                <div className="font-medium flex items-start gap-2">
                  <MapPin className="h-3 w-3 mt-1" />
                  {order.customer.address}
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">下单时间</label>
                <div className="font-medium flex items-center gap-2">
                  <Clock className="h-3 w-3" />
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
              {order.customer.note && (
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                  <label className="text-xs text-orange-600 font-medium">备注</label>
                  <div className="text-sm text-orange-800">{order.customer.note}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 订单内容 */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif font-bold text-lg flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                订单内容
              </h2>
              {isEditing && (
                <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      添加产品
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>添加产品</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {products.map(product => (
                        <div key={product.id} className="flex items-center justify-between border-b pb-2">
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">฿{product.price}</div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="secondary" onClick={() => addItem(product.id, 'fresh')}>
                              + 现做
                            </Button>
                            <Button size="sm" variant="secondary" onClick={() => addItem(product.id, 'frozen')}>
                              + 冷冻
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg border border-border/50">
                  <div className="flex-1">
                    <div className="font-medium flex items-center gap-2">
                      {item.name}
                      <Badge variant="secondary" className="text-xs font-normal">
                        {item.type === 'fresh' ? '现做' : '冷冻'}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">单价: ฿{item.price}</div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    {isEditing ? (
                      <div className="flex items-center border border-border rounded-md bg-white h-8">
                        <button 
                          onClick={() => updateItemQuantity(index, -1)}
                          className="px-2 h-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateItemQuantity(index, 1)}
                          className="px-2 h-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-sm font-medium">x{item.quantity}</div>
                    )}
                    
                    <div className="w-20 text-right font-bold">
                      ฿{item.price * item.quantity}
                    </div>

                    {isEditing && (
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => removeItem(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}

              <div className="border-t border-border pt-4 mt-4 flex justify-between items-center">
                <div className="text-muted-foreground">总计</div>
                <div className="text-2xl font-bold text-primary">฿{order.total}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
