import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function OrderStatus() {
  const [phone, setPhone] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    
    setLoading(true);
    // 模拟 API 请求延迟
    setTimeout(() => {
      setLoading(false);
      setHasSearched(true);
    }, 800);
  };

  return (
    <Layout>
      <div className="container py-12 max-w-md mx-auto min-h-[60vh]">
        <h1 className="font-serif text-2xl font-bold text-center mb-2">订单查询</h1>
        <p className="text-center text-muted-foreground mb-8">输入下单手机号，实时追踪美味</p>
        
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <Input 
            placeholder="请输入下单手机号 (如: 081-xxx-xxxx)" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-12 text-lg"
          />
          <Button type="submit" size="lg" className="h-12 px-6" disabled={loading}>
            {loading ? <span className="animate-spin">⌛</span> : <Search className="h-5 w-5" />}
          </Button>
        </form>

        {hasSearched && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <Card className="border-primary/20 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      订单 #ORD-20260122
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3" /> 2026-01-22 10:30
                    </p>
                  </div>
                  <Badge className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 text-sm">
                    制作中
                  </Badge>
                </div>
                
                {/* 进度条 */}
                <div className="relative pl-4 border-l-2 border-muted space-y-8 my-8 ml-2">
                  <div className="relative">
                    <div className="absolute -left-[21px] bg-green-500 h-3 w-3 rounded-full ring-4 ring-white" />
                    <p className="font-medium text-green-600">商家已接单</p>
                    <p className="text-xs text-muted-foreground">10:32</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[21px] bg-blue-500 h-3 w-3 rounded-full ring-4 ring-white animate-pulse" />
                    <p className="font-medium text-blue-600">正在精心制作中</p>
                    <p className="text-xs text-muted-foreground">10:35 - 预计还需 15 分钟</p>
                  </div>
                  <div className="relative opacity-50">
                    <div className="absolute -left-[21px] bg-muted h-3 w-3 rounded-full ring-4 ring-white" />
                    <p className="text-muted-foreground">等待配送员取货</p>
                  </div>
                  <div className="relative opacity-50">
                    <div className="absolute -left-[21px] bg-muted h-3 w-3 rounded-full ring-4 ring-white" />
                    <p className="text-muted-foreground">送达您的手中</p>
                  </div>
                </div>

                <div className="bg-secondary/30 p-4 rounded-lg mb-4">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <span className="font-medium">配送地址：</span>
                      <span className="text-muted-foreground">曼谷辉煌区 Rama 9 Soi 13...</span>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>招牌鲜肉大包 (现做) x4</span>
                    <span>฿100</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>水晶虾饺皇 (冷冻) x2</span>
                    <span>฿300</span>
                  </div>
                  <div className="flex justify-between font-bold mt-4 pt-2 border-t border-dashed">
                    <span>总计</span>
                    <span className="text-primary text-lg">฿400</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}
