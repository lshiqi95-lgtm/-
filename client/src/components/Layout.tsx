import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X, User, ChefHat } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // 模拟购物车数量，实际应从 Context 获取
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cart = JSON.parse(savedCart);
        setCartCount(cart.reduce((acc: number, item: any) => acc + item.quantity, 0));
      } catch (e) {
        console.error(e);
      }
    }
    
    // 监听自定义事件以更新购物车数量
    const handleCartUpdate = () => {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          const cart = JSON.parse(savedCart);
          setCartCount(cart.reduce((acc: number, item: any) => acc + item.quantity, 0));
        } catch (e) {
          console.error(e);
        }
      }
    };
    
    window.addEventListener('cart-updated', handleCartUpdate);
    return () => window.removeEventListener('cart-updated', handleCartUpdate);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "首页" },
    { href: "/order", label: "在线下单" },
    { href: "/status", label: "订单查询" },
    { href: "/map", label: "门店地图" },
    { href: "/share", label: "分享给好友" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Navigation Bar */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-white/90 backdrop-blur-md border-border/40 shadow-sm py-3" 
            : "bg-white border-transparent py-5"
        )}
      >
        <div className="container flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-full overflow-hidden">
              <img src="/images/user-logo.jpg" alt="维恩面点坊 Logo" className="h-full w-full object-cover" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">
              维恩面点坊
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-1",
                  location === link.href 
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary" 
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-primary text-primary-foreground border-2 border-white">
                  {cartCount}
                </Badge>
              )}
            </Link>
            
            <Link href="/admin/login" className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <User className="h-4 w-4" />
              <span>商户后台</span>
            </Link>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-8 mt-8">
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-full overflow-hidden">
                      <img src="/images/user-logo.jpg" alt="维恩面点坊 Logo" className="h-full w-full object-cover" />
                    </div>
                    <span className="font-serif text-xl font-bold">维恩面点坊</span>
                  </div>
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link 
                        key={link.href} 
                        href={link.href}
                        className={cn(
                          "text-lg font-medium py-2 border-b border-border/50 transition-colors",
                          location === link.href ? "text-primary border-primary" : "text-foreground"
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <Link href="/admin/login" className="text-lg font-medium py-2 border-b border-border/50 text-muted-foreground">
                      商户后台
                    </Link>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border mt-auto">
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full overflow-hidden">
                  <img src="/images/user-logo.jpg" alt="维恩面点坊 Logo" className="h-full w-full object-cover" />
                </div>
                <span className="font-serif text-xl font-bold">维恩面点坊</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                坚持传统手作工艺，严选天然食材。每一口都是安心的味道，为您带来最纯粹的面点享受。
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg">联系我们</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>地址：VN Mansion Executive Residence · 469/1, Rama 9 Soi 13, Bang Kapi, Huai Khwang, Bangkok, 10310, Thailand</p>
                <p>电话：0819880561</p>
                <p>营业时间：07:00 - 21:00</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-lg">快速链接</h3>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/order" className="hover:text-primary transition-colors">在线下单</Link>
                <Link href="/status" className="hover:text-primary transition-colors">订单查询</Link>
                <Link href="/map" className="hover:text-primary transition-colors">门店地图</Link>
                <Link href="/admin/login" className="hover:text-primary transition-colors">商户登录</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border/50 mt-12 pt-8 text-center text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} 维恩面点坊. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
