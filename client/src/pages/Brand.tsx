import Layout from "@/components/Layout";
import { Separator } from "@/components/ui/separator";

export default function Brand() {
  return (
    <Layout>
      {/* Brand Hero */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/brand-story.jpg" 
            alt="品牌故事背景" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white space-y-6 px-4">
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight">
            匠心手作，温暖如初
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            在快节奏的时代，我们选择慢下来，用双手感受面团的温度。
          </p>
        </div>
      </div>

      <div className="container py-20 md:py-32 max-w-4xl">
        {/* Story Section 1 */}
        <div className="space-y-8 text-center mb-24">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">Our Story</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            起源：一笼馒头的执念
          </h2>
          <div className="prose prose-lg mx-auto text-muted-foreground leading-relaxed">
            <p>
              维恩面点坊的故事，源于创始人对儿时味道的深深眷恋。记忆中，小时候掀开蒸笼的那一刻，白茫茫的蒸汽中透出的麦香，是世界上最治愈的味道。
            </p>
            <p>
              在这个工业化食品泛滥的年代，要在城市里找到一口纯粹的、没有添加剂的面点变得越来越难。为了找回那份纯粹，制作团队，走访了十几个面点之乡，拜师学艺，只为还原那一口最本真的味道。
            </p>
          </div>
        </div>

        <Separator className="my-16" />

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              食材：不妥协的坚持
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              我们相信，好的食物 70% 取决于食材。
            </p>
            <ul className="space-y-4">
              {[
                "面粉：选用进口高筋小麦粉，麦香浓郁。",
                "水源：使用多重过滤的纯净水和面。",
                "肉馅：坚持使用当日宰杀的冷鲜肉，拒绝冻肉。",
                "蔬菜：与有机农菜农合作，每日清晨送达。"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/images/hero-banner.jpg" 
              alt="优质食材" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Craft Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative aspect-square rounded-2xl overflow-hidden shadow-xl -rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/images/product-shrimp-dumpling.jpg" 
              alt="精湛工艺" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              工艺：时间的艺术
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              在这个追求效率的时代，我们愿意花时间。
            </p>
            <p className="text-muted-foreground leading-relaxed">
              老面发酵需要 12 小时，手工揉面需要 30 分钟，醒发需要 45 分钟。每一个步骤都不能省略，每一分钟都不能缩减。因为我们知道，时间赋予食物的风味，是任何添加剂都无法模拟的。
            </p>
            <p className="text-muted-foreground leading-relaxed">
              我们的面点师平均拥有 10 年以上的从业经验，他们手上的温度，就是维恩面点坊的温度。
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
