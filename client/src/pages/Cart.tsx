import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CartItem {
  id: string;
  cartId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  type: 'fresh' | 'frozen';
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    note: ""
  });
  const [, setLocation] = useLocation();

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    setIsLoading(false);
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const handleQuantityChange = (cartId: string, delta: number) => {
    const newCart = cartItems.map(item => {
      if (item.cartId === cartId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    updateCart(newCart);
  };

  const handleRemoveItem = (cartId: string) => {
    const newCart = cartItems.filter(item => item.cartId !== cartId);
    updateCart(newCart);
    toast.success("商品已移除");
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      toast.error("购物车是空的");
      return;
    }

    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("请填写完整的联系信息（姓名、电话、地址）");
      return;
    }

    // 模拟提交订单
    const order = {
      id: `ORD-${Date.now()}`,
      items: cartItems,
      customer: formData,
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'making', // 默认为制作中
      createdAt: new Date().toISOString()
    };

    // 保存到本地模拟数据库（用于后台展示）
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    localStorage.setItem('orders', JSON.stringify([order, ...existingOrders]));

    // 清空购物车
    localStorage.removeItem('cart');
    setCartItems([]);
    window.dispatchEvent(new Event('cart-updated'));

    toast.success("订单提交成功！我们会尽快联系您确认。");
    
    // 延迟跳转回首页
    setTimeout(() => {
      setLocation("/");
    }, 2000);
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (isLoading) {
    return <Layout><div className="py-20 text-center">加载中...</div></Layout>;
  }

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="font-serif text-3xl font-bold mb-8">我的购物车</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 rounded-2xl border border-dashed border-border">
            <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h2 className="text-xl font-medium mb-2">购物车是空的</h2>
            <p className="text-muted-foreground mb-8">快去选购一些美味的面点吧！</p>
            <Link href="/order">
              <Button size="lg" className="rounded-full px-8">
                去逛逛
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item.cartId} className="flex gap-4 p-4 bg-white rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-all">
                  <div className="h-24 w-24 shrink-0 rounded-lg overflow-hidden bg-secondary/30">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <span className={cn(
                          "text-xs px-2 py-0.5 rounded-full",
                          item.type === 'fresh' ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"
                        )}>
                          {item.type === 'fresh' ? '现做 (热)' : '冷冻 (生)'}
                        </span>
                      </div>
                      <button 
                        onClick={() => handleRemoveItem(item.cartId)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-border rounded-md h-8">
                        <button 
                          onClick={() => handleQuantityChange(item.cartId, -1)}
                          className="px-2 h-full hover:bg-secondary transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(item.cartId, 1)}
                          className="px-2 h-full hover:bg-secondary transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-bold text-lg">฿{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="flex justify-between items-center pt-4">
                <Link href="/order" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  继续购物
                </Link>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-2xl border border-border shadow-sm sticky top-24">
                <h3 className="font-serif text-xl font-bold mb-6">订单信息</h3>
                
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">联系人姓名 *</label>
                    <Input 
                      id="name" 
                      placeholder="请输入您的姓名" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">联系电话 *</label>
                    <Input 
                      id="phone" 
                      placeholder="请输入手机号码" 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="address" className="text-sm font-medium">配送地址 *</label>
                    <Textarea 
                      id="address" 
                      placeholder="请输入详细配送地址（街道、门牌号等）" 
                      className="resize-none h-20"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="note" className="text-sm font-medium">备注信息</label>
                    <Textarea 
                      id="note" 
                      placeholder="例如：少辣、不要葱、预计18:00自取..." 
                      className="resize-none h-20"
                      value={formData.note}
                      onChange={(e) => setFormData({...formData, note: e.target.value})}
                    />
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>商品小计</span>
                      <span>฿{totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>配送费</span>
                      <span>฿0.00</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 text-foreground">
                      <span>合计</span>
                      <span className="text-primary">฿{totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Button type="submit" size="lg" className="w-full mt-6 text-lg font-bold">
                    提交订单
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    点击提交即表示您同意我们的服务条款
                  </p>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
