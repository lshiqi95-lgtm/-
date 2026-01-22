import { useRoute } from "wouter";
import AdminLayout from "@/components/AdminLayout";
import { mockOrders, mockProducts } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

export default function OrderDetail() {
  const [, params] = useRoute("/admin/orders/:id");
  const orderId = params?.id;
  const initialOrder = mockOrders.find(o => o.id === orderId) || mockOrders[0];
  
  const [order, setOrder] = useState(initialOrder);
  const [isEditing, setIsEditing] = useState(false);

  const handleQuantityChange = (index: number, val: number) => {
    const newItems = [...order.items];
    newItems[index].quantity = val;
    setOrder({ ...order, items: newItems });
  };

  const handleRemoveItem = (index: number) => {
    const newItems = order.items.filter((_, i) => i !== index);
    setOrder({ ...order, items: newItems });
  };

  const handleAddItem = () => {
    const product = mockProducts[0];
    setOrder({
      ...order,
      items: [...order.items, { 
        productId: product.id, 
        name: product.name, 
        price: product.price, 
        quantity: 1, 
        type: "fresh" 
      }]
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    toast.success("订单修改已保存");
  };

  return (
    <AdminLayout title={`订单详情 ${orderId}`}>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h2 className="text-xl font-bold">订单 #{order.id}</h2>
            <p className="text-sm text-muted-foreground">下单时间: {order.createdAt}</p>
          </div>
          <Button onClick={() => isEditing ? handleSave() : setIsEditing(true)}>
            {isEditing ? <Save className="h-4 w-4 mr-2" /> : null}
            {isEditing ? "保存修改" : "修改订单"}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>客户信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">姓名</span>
                <span className="font-medium">{order.customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">电话</span>
                <span className="font-medium">{order.customer.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">地址</span>
                <span className="font-medium text-right max-w-[200px]">{order.customer.address}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>订单状态</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">当前状态</span>
                <Select defaultValue={order.status} disabled={!isEditing}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="making">制作中</SelectItem>
                    <SelectItem value="delivering">配送中</SelectItem>
                    <SelectItem value="completed">已完成</SelectItem>
                    <SelectItem value="cancelled">已取消</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">支付状态</span>
                <Select defaultValue={order.paymentStatus} disabled={!isEditing}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paid">已付款</SelectItem>
                    <SelectItem value="unpaid">未付款</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>产品明细</CardTitle>
            {isEditing && (
              <Button size="sm" variant="outline" onClick={handleAddItem}>
                <Plus className="h-4 w-4 mr-2" />
                添加产品
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>产品名称</TableHead>
                  <TableHead>类型</TableHead>
                  <TableHead className="w-[100px]">数量</TableHead>
                  <TableHead className="text-right">单价</TableHead>
                  <TableHead className="text-right">小计</TableHead>
                  {isEditing && <TableHead className="w-[50px]"></TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {isEditing ? (
                        <Select defaultValue={item.productId}>
                          <SelectTrigger>
                            <SelectValue placeholder={item.name} />
                          </SelectTrigger>
                          <SelectContent>
                            {mockProducts.map(p => (
                              <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : item.name}
                    </TableCell>
                    <TableCell>
                      {item.type === "fresh" ? "现做" : "冷冻"}
                    </TableCell>
                    <TableCell>
                      {isEditing ? (
                        <Input 
                          type="number" 
                          value={item.quantity} 
                          onChange={(e) => handleQuantityChange(index, parseInt(e.target.value))}
                          className="h-8"
                        />
                      ) : item.quantity}
                    </TableCell>
                    <TableCell className="text-right">฿{item.price}</TableCell>
                    <TableCell className="text-right font-medium">
                      ฿{item.price * item.quantity}
                    </TableCell>
                    {isEditing && (
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-red-500"
                          onClick={() => handleRemoveItem(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex justify-end mt-6 text-xl font-bold">
              总计: <span className="text-primary ml-2">฿{order.items.reduce((sum, i) => sum + i.price * i.quantity, 0)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
