import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, Trash2, AlertTriangle } from "lucide-react";

/** 损耗结构 */
type LossItem = {
  id: string;
  date: string;
  orderId?: string;
  product: string;
  reason: string;
  quantity: number;
  unitCost: number;
};

/** 初始示例数据 (已清空) */
const initialLosses: LossItem[] = [];

export default function AdminLosses() {
  const [losses, setLosses] = useState<LossItem[]>(initialLosses);

  /** 新增输入 */
  const [date, setDate] = useState("");
  const [orderId, setOrderId] = useState("");
  const [product, setProduct] = useState("");
  const [reason, setReason] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitCost, setUnitCost] = useState("");

  /** 新增损耗 */
  const addLoss = () => {
    if (!date || !product || !quantity || !unitCost) return;

    setLosses([
      ...losses,
      {
        id: Date.now().toString(),
        date,
        orderId,
        product,
        reason: reason || "其他",
        quantity: Number(quantity),
        unitCost: Number(unitCost),
      },
    ]);

    setDate("");
    setOrderId("");
    setProduct("");
    setReason("");
    setQuantity("");
    setUnitCost("");
  };

  /** 调整数量 */
  const updateQty = (id: string, delta: number) => {
    setLosses(
      losses.map(l =>
        l.id === id
          ? { ...l, quantity: Math.max(0, l.quantity + delta) }
          : l
      )
    );
  };

  /** 删除 */
  const removeLoss = (id: string) => {
    setLosses(losses.filter(l => l.id !== id));
  };

  /** 损耗总金额（给成本管理用） */
  const totalLossCost = losses.reduce(
    (sum, l) => sum + l.quantity * l.unitCost,
    0
  );

  return (
    <AdminLayout title="损耗记录">
      <div className="space-y-6">

        {/* 顶部统计 */}
        <div className="bg-white p-4 rounded-xl border">
          <div className="text-sm text-muted-foreground">损耗总金额</div>
          <div className="text-2xl font-bold text-red-600">
            ฿{totalLossCost.toLocaleString()}
          </div>
        </div>

        {/* 新增损耗 */}
        <div className="bg-white p-4 rounded-xl border space-y-3">
          <h2 className="font-semibold">新增损耗记录</h2>

          <div className="grid grid-cols-6 gap-3">
            <Input placeholder="日期 2026-01-22" value={date} onChange={e => setDate(e.target.value)} />
            <Input placeholder="订单号(可选)" value={orderId} onChange={e => setOrderId(e.target.value)} />
            <Input placeholder="产品" value={product} onChange={e => setProduct(e.target.value)} />
            <Input placeholder="损耗原因" value={reason} onChange={e => setReason(e.target.value)} />
            <Input type="number" placeholder="数量" value={quantity} onChange={e => setQuantity(e.target.value)} />
            <Input type="number" placeholder="单位成本" value={unitCost} onChange={e => setUnitCost(e.target.value)} />
          </div>

          <div className="flex justify-end">
            <Button onClick={addLoss}>新增损耗</Button>
          </div>
        </div>

        {/* 损耗表格 */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>日期</TableHead>
                <TableHead>关联订单</TableHead>
                <TableHead>损耗原因</TableHead>
                <TableHead>涉及产品</TableHead>
                <TableHead className="text-right">数量</TableHead>
                <TableHead className="text-right">金额</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {losses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <AlertTriangle className="h-8 w-8 text-muted-foreground/50" />
                      <p>暂无损耗记录</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                losses.map(loss => (
                  <TableRow key={loss.id}>
                    <TableCell>{loss.date}</TableCell>
                    <TableCell className="font-mono text-sm">{loss.orderId || "-"}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        {loss.reason}
                      </Badge>
                    </TableCell>
                    <TableCell>{loss.product}</TableCell>
                    <TableCell className="text-right font-medium">
                      {loss.quantity}
                    </TableCell>
                    <TableCell className="text-right text-red-600 font-bold">
                      ฿{(loss.quantity * loss.unitCost).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="outline" onClick={() => updateQty(loss.id, 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={() => updateQty(loss.id, -1)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="destructive" onClick={() => removeLoss(loss.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
