import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Minus,
  AlertTriangle,
  Package,
  Trash2,
} from "lucide-react";

/** 原材料类型 */
type InventoryItem = {
  id: string;
  name: string;
  unit: string;
  inQty: number;
  usedQty: number;
  lossQty: number;
};

const STORAGE_KEY = "admin_inventory_data";

const initialData: InventoryItem[] = [
  { id: "1", name: "中筋面粉", unit: "kg", inQty: 500, usedQty: 320, lossQty: 0 },
  { id: "2", name: "黑猪肉", unit: "kg", inQty: 100, usedQty: 85, lossQty: 0 },
  { id: "3", name: "青菜", unit: "kg", inQty: 50, usedQty: 45, lossQty: 0 },
  { id: "4", name: "香菇", unit: "kg", inQty: 30, usedQty: 12, lossQty: 0 },
];

export default function AdminInventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("kg");
  const [qty, setQty] = useState("");

  /** 初始化加载 */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(initialData);
    }
  }, []);

  /** 自动保存 */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  /** 当前库存 */
  const getRemain = (i: InventoryItem) =>
    i.inQty - i.usedQty - i.lossQty;

  /** 新增原材料 */
  const addItem = () => {
    if (!name || !qty) return;

    setItems([
      ...items,
      {
        id: Date.now().toString(),
        name: name.trim(),
        unit,
        inQty: Number(qty),
        usedQty: 0,
        lossQty: 0,
      },
    ]);

    setName("");
    setQty("");
  };

  /** 删除 */
  const removeItem = (id: string) => {
    if (!confirm("确定删除该原材料？")) return;
    setItems(items.filter(i => i.id !== id));
  };

  /** 入库 */
  const handleIn = (id: string) => {
    const qty = Number(prompt("请输入入库数量"));
    if (!qty || qty <= 0) return;

    setItems(items.map(i =>
      i.id === id ? { ...i, inQty: i.inQty + qty } : i
    ));
  };

  /** 出库 */
  const handleOut = (id: string) => {
    const qty = Number(prompt("请输入出库 / 使用数量"));
    if (!qty || qty <= 0) return;

    setItems(items.map(i =>
      i.id === id ? { ...i, usedQty: i.usedQty + qty } : i
    ));
  };

  /** 损耗 */
  const handleLoss = (id: string) => {
    const qty = Number(prompt("请输入损耗数量"));
    if (!qty || qty <= 0) return;

    setItems(items.map(i =>
      i.id === id ? { ...i, lossQty: i.lossQty + qty } : i
    ));
  };

  return (
    <AdminLayout title="库存管理">
      <div className="space-y-6">

        {/* 新增原材料 */}
        <div className="bg-white p-4 rounded-xl border space-y-4">
          <div className="font-semibold">新增原材料</div>
          <div className="grid grid-cols-4 gap-4">
            <Input placeholder="名称" value={name} onChange={e => setName(e.target.value)} />
            <Input placeholder="单位 (kg / 包)" value={unit} onChange={e => setUnit(e.target.value)} />
            <Input type="number" placeholder="初始数量" value={qty} onChange={e => setQty(e.target.value)} />
            <Button onClick={addItem}>
              <Plus className="h-4 w-4 mr-1" /> 新增
            </Button>
          </div>
        </div>

        {/* 表格 */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>原材料</TableHead>
                <TableHead className="text-right">已进</TableHead>
                <TableHead className="text-right">已用</TableHead>
                <TableHead className="text-right">损耗</TableHead>
                <TableHead className="text-right">当前库存</TableHead>
                <TableHead className="text-center">状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {items.map(item => {
                const remain = getRemain(item);
                const warn = remain < 1;

                return (
                  <TableRow key={item.id}>
                    <TableCell className="flex items-center gap-2 font-medium">
                      <Package className="h-4 w-4" />
                      {item.name}
                    </TableCell>
                    <TableCell className="text-right">{item.inQty} {item.unit}</TableCell>
                    <TableCell className="text-right">{item.usedQty} {item.unit}</TableCell>
                    <TableCell className="text-right text-red-500">{item.lossQty} {item.unit}</TableCell>
                    <TableCell className="text-right font-bold">{remain} {item.unit}</TableCell>
                    <TableCell className="text-center">
                      {warn ? (
                        <Badge variant="destructive">低于 1{item.unit}</Badge>
                      ) : (
                        <Badge className="bg-green-500">正常</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="outline" onClick={() => handleIn(item.id)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={() => handleOut(item.id)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={() => handleLoss(item.id)}>
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                        </Button>
                        <Button size="icon" variant="destructive" onClick={() => removeItem(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
}
