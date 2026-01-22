"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { mockLosses } from "@/data/mock";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Receipt } from "lucide-react";

/** 成本类型 */
type CostItem = {
  id: string;
  type: "material" | "equipment" | "other" | "loss";
  name: string;
  amount: number;
  date: string;
};

const STORAGE_KEY = "admin_costs";

/** 初始成本 (已清空) */
const baseCosts: CostItem[] = [];

/** 损耗成本（只读） */
const lossCosts: CostItem[] = mockLosses.map(l => ({
  id: `loss-${l.id}`,
  type: "loss",
  name: `损耗：${l.product}（${l.reason}）`,
  amount: l.quantity * l.unitCost,
  date: l.date,
}));

export default function AdminCosts() {

  /** 可编辑成本（本地保存） */
  const [editableCosts, setEditableCosts] = useState<CostItem[]>([]);

  /** 读取本地存储 */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setEditableCosts(JSON.parse(saved));
    } else {
      setEditableCosts(baseCosts);
    }
  }, []);

  /** 写入本地存储 */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(editableCosts));
  }, [editableCosts]);

  const costs = [...editableCosts, ...lossCosts];

  /** 新增表单 */
  const [newCost, setNewCost] = useState({
    name: "",
    amount: "",
    type: "material" as "material" | "equipment" | "other",
    date: "",
  });

  /** 新增 */
  const addCost = () => {
    if (!newCost.name || !newCost.amount || !newCost.date) return;

    setEditableCosts(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newCost.name,
        amount: Number(newCost.amount),
        type: newCost.type,
        date: newCost.date,
      },
    ]);

    setNewCost({ name: "", amount: "", type: "material", date: "" });
  };

  /** 删除 */
  const deleteCost = (id: string) => {
    setEditableCosts(prev => prev.filter(c => c.id !== id));
  };

  /** 统计 */
  const materialCost = costs.filter(c => c.type === "material").reduce((s, c) => s + c.amount, 0);
  const lossCost = costs.filter(c => c.type === "loss").reduce((s, c) => s + c.amount, 0);
  const totalCost = costs.reduce((s, c) => s + c.amount, 0);

  return (
    <AdminLayout title="成本管理">
      <div className="space-y-6">

        {/* 统计 */}
        <div className="grid grid-cols-3 gap-4">
          <Stat label="总成本" value={totalCost} color="text-red-600" />
          <Stat label="原料成本" value={materialCost} color="text-blue-600" />
          <Stat label="损耗成本" value={lossCost} color="text-orange-600" />
        </div>

        {/* 新增 */}
        <div className="bg-white p-4 rounded-xl border flex gap-3 items-end">
          <Input placeholder="项目名称" value={newCost.name}
            onChange={e => setNewCost({ ...newCost, name: e.target.value })} />
          <Input placeholder="金额" type="number" value={newCost.amount}
            onChange={e => setNewCost({ ...newCost, amount: e.target.value })} />
          <Input type="date" value={newCost.date}
            onChange={e => setNewCost({ ...newCost, date: e.target.value })} />
          <select
            className="border rounded-md h-10 px-2"
            value={newCost.type}
            onChange={e => setNewCost({ ...newCost, type: e.target.value as any })}
          >
            <option value="material">原料</option>
            <option value="equipment">设备</option>
            <option value="other">其他</option>
          </select>
          <Button onClick={addCost}>
            <Plus className="h-4 w-4 mr-1" /> 新增
          </Button>
        </div>

        {/* 列表 */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>项目</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>日期</TableHead>
                <TableHead className="text-right">金额</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {costs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <Receipt className="h-8 w-8 text-muted-foreground/50" />
                      <p>暂无成本记录</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                costs.map(c => (
                  <TableRow key={c.id}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>
                      {c.type === "loss" && <Badge className="bg-orange-500">损耗</Badge>}
                      {c.type === "material" && <Badge className="bg-blue-500">原料</Badge>}
                      {c.type === "equipment" && <Badge>设备</Badge>}
                      {c.type === "other" && <Badge variant="secondary">其他</Badge>}
                    </TableCell>
                    <TableCell>{c.date}</TableCell>
                    <TableCell className="text-right font-bold text-red-600">
                      -฿{c.amount}
                    </TableCell>
                    <TableCell className="text-right">
                      {c.type !== "loss" && (
                        <Button size="sm" variant="ghost" onClick={() => deleteCost(c.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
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

/** 统计卡 */
function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className={`text-2xl font-bold ${color}`}>
        ฿{value.toLocaleString()}
      </div>
    </div>
  );
}
