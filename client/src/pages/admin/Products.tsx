import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Upload, X, PackageOpen, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/components/ProductCard";
import { products as seedProducts } from "@/data/products";

// 扩展 Product 接口以适应编辑状态
type EditableProduct = Product & {
  unit?: string;
  images?: string[];
};

const STORAGE_KEY = "admin_products";

export default function AdminProducts() {
  const [products, setProducts] = useState<EditableProduct[]>([]);
  const [editing, setEditing] = useState<EditableProduct | null>(null);

  // 初始化加载数据
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // 如果本地存储为空数组，但我们有种子数据，则加载种子数据
        if (Array.isArray(parsed) && parsed.length === 0 && seedProducts.length > 0) {
          setProducts(seedProducts);
        } else {
          setProducts(parsed);
        }
      } catch (e) {
        console.error("Failed to parse products", e);
        setProducts(seedProducts);
      }
    } else {
      // 如果没有本地存储，直接加载种子数据
      setProducts(seedProducts);
    }
  }, []);

  // 保存数据到 localStorage
  useEffect(() => {
    if (products.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
      } catch (e) {
        console.error("Storage quota exceeded", e);
        toast.error("存储空间不足，无法保存更多图片。请删除部分旧图片或使用更小的图片。");
      }
    }
  }, [products]);

  const handleDelete = (id: string) => {
    if (confirm("确定删除该产品？")) {
      setProducts(products.filter(p => p.id !== id));
      toast.success("产品已删除");
    }
  };

  const handleResetData = () => {
    if (confirm("确定要重置为默认菜单数据吗？这将覆盖当前的修改。")) {
      setProducts(seedProducts);
      toast.success("已重置为默认菜单");
    }
  };

  const handleSave = () => {
    if (!editing) return;

    // 简单的表单验证
    if (!editing.name || !editing.price) {
      toast.error("请填写产品名称和价格");
      return;
    }

    setProducts(list => {
      const exists = list.find(p => p.id === editing.id);
      if (exists) {
        return list.map(p => (p.id === editing.id ? editing : p));
      } else {
        return [...list, editing];
      }
    });
    setEditing(null);
    toast.success("产品已保存");
  };

  const handleAddNew = () => {
    setEditing({
      id: crypto.randomUUID(),
      name: "",
      description: "",
      category: "",
      price: 0,
      image: "",
      itemsPerBox: 1,
      unit: "个",
      isHot: false,
      images: [],
    });
  };

  const handleImageUpload = (files: FileList | null) => {
    if (!files || !editing) return;

    const compressImage = (file: File): Promise<string> => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement("canvas");
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 800;
            let width = img.width;
            let height = img.height;

            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx?.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", 0.6)); // 压缩为 JPEG，质量 0.6
          };
          img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
      });
    };

    const readers = Array.from(files).map(file => compressImage(file));

    Promise.all(readers).then(images => {
      // 如果是第一张图，同时也设置为封面图
      const newImages = [...(editing.images || []), ...images];
      setEditing({
        ...editing,
        images: newImages,
        image: editing.image || newImages[0] || ""
      });
    });
  };

  const removeImage = (idx: number) => {
    if (!editing?.images) return;
    const newImages = editing.images.filter((_, i) => i !== idx);
    setEditing({
      ...editing,
      images: newImages,
      image: newImages.length > 0 ? newImages[0] : "" // 更新封面图
    });
  };

  return (
    <AdminLayout title="产品管理">
      <div className="flex justify-end mb-4 gap-2">
        <Button variant="outline" onClick={handleResetData}>
          <RefreshCw className="mr-2 h-4 w-4" /> 重置默认菜单
        </Button>
        <Button onClick={handleAddNew}>
          <Plus className="mr-2 h-4 w-4" /> 新增产品
        </Button>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>产品</TableHead>
              <TableHead>分类</TableHead>
              <TableHead>价格</TableHead>
              <TableHead>每盒数量</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <PackageOpen className="h-8 w-8 opacity-50" />
                    <p>暂无产品数据，请点击右上角新增</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              products.map(p => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded object-cover bg-gray-100" />
                      ) : (
                        <div className="w-10 h-10 rounded bg-gray-100 flex items-center justify-center text-xs text-gray-400">
                          无图
                        </div>
                      )}
                      <div>
                        <div className="font-medium">{p.name}</div>
                        {p.isHot && <Badge variant="secondary" className="mt-0.5 text-[10px] h-4 px-1">热销</Badge>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{p.category || "-"}</TableCell>
                  <TableCell className="font-bold">฿{p.price}</TableCell>
                  <TableCell>{p.itemsPerBox || 1} {p.unit || "个"}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-500 hover:bg-green-600">在售</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => setEditing({ ...p })}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* 编辑弹窗 */}
      <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "编辑产品" : "新增产品"}</DialogTitle>
          </DialogHeader>

          {editing && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="col-span-2">
                <label className="text-sm font-medium mb-1 block">产品名称</label>
                <Input
                  placeholder="例如：鲜肉大包"
                  value={editing.name}
                  onChange={e => setEditing({ ...editing, name: e.target.value })}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">分类</label>
                <Input
                  placeholder="例如：包子类"
                  value={editing.category}
                  onChange={e => setEditing({ ...editing, category: e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">价格 (฿)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={editing.price}
                  onChange={e => setEditing({ ...editing, price: +e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">每盒数量</label>
                <Input
                  type="number"
                  placeholder="1"
                  value={editing.itemsPerBox || 1}
                  onChange={e => setEditing({ ...editing, itemsPerBox: +e.target.value })}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">单位</label>
                <Input
                  placeholder="个 / 盒 / 包"
                  value={editing.unit || ""}
                  onChange={e => setEditing({ ...editing, unit: e.target.value })}
                />
              </div>

              <div className="col-span-2">
                <label className="text-sm font-medium mb-1 block">描述</label>
                <Input
                  placeholder="简短描述产品特色..."
                  value={editing.description}
                  onChange={e => setEditing({ ...editing, description: e.target.value })}
                />
              </div>

              <div className="col-span-2 flex items-center gap-2 pt-2">
                <Switch
                  checked={editing.isHot}
                  onCheckedChange={v => setEditing({ ...editing, isHot: v })}
                />
                <span className="text-sm">设为热销产品（将在首页推荐展示）</span>
              </div>

              {/* 图片上传 */}
              <div className="col-span-2 space-y-2 pt-2 border-t mt-2">
                <label className="text-sm font-medium">产品图片</label>
                <div className="flex gap-3 flex-wrap">
                  {editing.images?.map((img, idx) => (
                    <div key={idx} className="relative w-20 h-20 group">
                      <img src={img} className="w-full h-full object-cover rounded border" />
                      <button
                        className="absolute -top-2 -right-2 bg-white rounded-full shadow p-0.5 hover:bg-red-50 text-red-500"
                        onClick={() => removeImage(idx)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <label className="w-20 h-20 border border-dashed rounded flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload size={18} className="text-gray-400 mb-1" />
                    <span className="text-[10px] text-gray-400">上传图片</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      hidden
                      onChange={e => handleImageUpload(e.target.files)}
                    />
                  </label>
                </div>
                <p className="text-xs text-muted-foreground">第一张图片将作为封面图展示。</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>取消</Button>
            <Button onClick={handleSave}>保存</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
