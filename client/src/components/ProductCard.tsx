import { useState } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tags?: string[];
  isHot?: boolean;
  itemsPerBox?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, type: 'fresh' | 'frozen') => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [type, setType] = useState<'fresh' | 'frozen'>('fresh');

  const handleAddToCart = () => {
    onAddToCart(product, quantity, type);
    toast.success(`已添加 ${quantity} 份 ${product.name} (${type === 'fresh' ? '现做' : '冷冻'}) 到购物车`);
    setQuantity(1);
    
    // 触发自定义事件更新购物车数量
    window.dispatchEvent(new Event('cart-updated'));
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary/30">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.isHot && (
          <Badge className="absolute top-3 left-3 bg-orange-500 hover:bg-orange-600 text-white border-none shadow-sm">
            热销
          </Badge>
        )}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-3 right-3 flex gap-1">
            {product.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-white/90 backdrop-blur-sm text-xs font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="font-bold text-lg text-primary">
            ฿{product.price}
          </span>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>
        
        <div className="space-y-4 mt-auto">
          {/* Type Selection */}
          <div className="flex p-1 bg-secondary rounded-lg">
            <button
              onClick={() => setType('fresh')}
              className={cn(
                "flex-1 text-xs font-medium py-1.5 rounded-md transition-all",
                type === 'fresh' 
                  ? "bg-white text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              现做 (热)
            </button>
            <button
              onClick={() => setType('frozen')}
              className={cn(
                "flex-1 text-xs font-medium py-1.5 rounded-md transition-all",
                type === 'frozen' 
                  ? "bg-white text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              冷冻 (生)
            </button>
          </div>
          
          {/* Quantity and Add Button */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center border border-border rounded-md h-9">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2 h-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                disabled={quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-8 text-center text-sm font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-2 h-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            
            <Button 
              onClick={handleAddToCart}
              className="flex-1 h-9 text-sm font-medium bg-primary hover:bg-primary/90 text-white shadow-sm hover:shadow transition-all active:scale-95"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              加入购物车
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
