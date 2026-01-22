import { Link } from "wouter";
import { ArrowRight, ChefHat, ShieldCheck, Clock, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { Product } from "@/components/ProductCard";

export default function Home() {
  const [hotProducts, setHotProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("admin_products");
    if (savedProducts) {
      try {
        const products: Product[] = JSON.parse(savedProducts);
        // 筛选热销产品，取前3个
        const hot = products.filter(p => p.isHot).slice(0, 3);
        setHotProducts(hot);
      } catch (e) {
        console.error("Failed to load products", e);
      }
    }
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-secondary/20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent z-10" />
          <img 
            src="/images/home-bg-new.jpg" 
            alt="维恩面点坊曼谷店" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container relative z-20 py-20">
          <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-primary/20 text-primary text-sm font-medium shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              今日现做，新鲜出炉
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
              纯粹手作，<br />
              <span className="text-primary">安心</span>的味道。
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              维恩面点坊坚持使用天然食材，拒绝任何添加剂。每一道面点都经过 12 道工序手工制作，只为还原食物最本真的美味。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/order">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  立即下单
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/brand">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full bg-white/80 backdrop-blur-sm border-primary/20 hover:bg-white hover:border-primary/50 text-foreground shadow-sm hover:shadow transition-all duration-300">
                  了解品牌
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              为什么选择维恩？
            </h2>
            <p className="text-muted-foreground">
              我们不只是做面点，更是在传递一份对食物的敬畏之心。
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <ShieldCheck className="h-8 w-8 text-primary" />,
                title: "食品安全",
                desc: "透明化厨房，严格的卫生标准，每一口都放心。"
              },
              {
                icon: <Leaf className="h-8 w-8 text-primary" />,
                title: "天然食材",
                desc: "严选优质面粉与新鲜馅料，0 添加剂，0 防腐剂。"
              },
              {
                icon: <ChefHat className="h-8 w-8 text-primary" />,
                title: "匠心手作",
                desc: "十年以上经验面点师亲手制作，传承经典老味道。"
              },
              {
                icon: <Clock className="h-8 w-8 text-primary" />,
                title: "现做现发",
                desc: "每日清晨制作，极速冷链配送，锁住新鲜口感。"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-8 rounded-2xl bg-secondary/30 hover:bg-white border border-transparent hover:border-border/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-6 inline-flex p-4 rounded-xl bg-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Teaser */}
      <section className="py-24 bg-secondary/30 overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                <img 
                  src="/images/brand-story.jpg" 
                  alt="面点师正在揉面" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            </div>
            
            <div className="lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  从一粒麦子，<br />到您手中的温度。
                </h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
              </div>
              
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  维恩面点坊的故事始于一个简单的愿望：让忙碌的都市人也能吃到像家里一样放心、温暖的面点。
                </p>
                <p>
                  我们相信，好的食物不需要复杂的调味，只需要时间的沉淀和手艺的坚持。每一次揉面，每一次醒发，都是与食材的对话。
                </p>
              </div>
              
              <div className="pt-4">
                <Link href="/brand" className="text-primary text-lg font-medium p-0 hover:no-underline group inline-flex items-center">
                  阅读完整的品牌故事
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Preview */}
      {hotProducts.length > 0 && (
        <section className="py-24 bg-white">
          <div className="container">
            <div className="flex justify-between items-end mb-12">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  当季热销
                </h2>
                <p className="text-muted-foreground">
                  深受顾客喜爱的经典美味
                </p>
              </div>
              <Link href="/order">
                <Button variant="outline" className="hidden md:flex">
                  查看全部菜单
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {hotProducts.map((item) => (
                <Link key={item.id} href="/order" className="block">
                  <div className="group cursor-pointer space-y-4">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-secondary/30 relative">
                      <img 
                        src={item.image || "/images/placeholder-food.jpg"} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        立即购买
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-medium text-primary">฿{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-12 text-center md:hidden">
              <Link href="/order">
                <Button variant="outline" className="w-full">
                  查看全部菜单
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-grid-lg" />
        <div className="container relative z-10 text-center space-y-8">
          <h2 className="font-serif text-3xl md:text-5xl font-bold">
            想吃点热乎的？
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
            支持在线预订，到店自取或同城配送。现在下单，最快 30 分钟送达。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/order">
              <Button size="lg" variant="secondary" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                开始点餐
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-14 px-8 text-lg rounded-full bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("链接已复制，快去分享给好友吧！");
              }}
            >
              分享给好友
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
