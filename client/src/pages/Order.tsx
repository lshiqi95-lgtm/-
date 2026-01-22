import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ProductCard, { Product } from "@/components/ProductCard";
import { products as initialProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function OrderPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  // 加载产品数据（优先从 localStorage 读取后台配置的数据）
  useEffect(() => {
    const savedProducts = localStorage.getItem("admin_products");
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(initialProducts);
      }
    } else {
      setProducts(initialProducts);
    }
    
    // 更新购物车数量
    updateCartCount();
    
    // 监听购物车更新事件
    window.addEventListener('cart-updated', updateCartCount);
    return () => window.removeEventListener('cart-updated', updateCartCount);
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
    setCartCount(count);
  };

  const handleAddToCart = (product: Product, quantity: number, type: 'fresh' | 'frozen') => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItemIndex = cart.findIndex(
      (item: any) => item.id === product.id && item.type === type
    );

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity,
        type,
        addedAt: new Date().toISOString()
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  };

  // 提取所有分类
  const categories = ["全部", ...Array.from(new Set(products.map(p => p.category)))];

  // 筛选产品
  const filteredProducts = products.filter(p => {
    const matchCategory = activeCategory === "全部" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              在线点餐
            </h1>
            <p className="text-muted-foreground text-lg">
              精选优质食材，每日新鲜现做。支持到店自取与同城配送。
            </p>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* 搜索和筛选栏 */}
        <div className="flex flex-col md:flex-row gap-6 mb-8 sticky top-20 z-30 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-border/50">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="搜索想吃的面点..." 
              className="pl-9 bg-secondary/50 border-transparent focus:bg-white transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 产品列表 */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-secondary mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground">没有找到相关商品</h3>
            <p className="text-muted-foreground mt-2">换个关键词或分类试试看吧</p>
            <Button 
              variant="link" 
              onClick={() => {
                setActiveCategory("全部");
                setSearchQuery("");
              }}
              className="mt-4"
            >
              查看全部商品
            </Button>
          </div>
        )}
      </div>

      {/* 悬浮购物车按钮 (移动端) */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <Link href="/cart">
          <Button size="lg" className="h-14 w-14 rounded-full shadow-xl bg-primary hover:bg-primary/90 p-0 relative">
            <ShoppingCart className="h-6 w-6 text-white" />
            {cartCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 rounded-full bg-red-500 border-2 border-white text-white text-xs">
                {cartCount}
              </Badge>
            )}
          </Button>
        </Link>
      </div>
    </Layout>
  );
}
