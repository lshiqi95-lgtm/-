import { Product } from "@/components/ProductCard";

export const products: Product[] = [
  // 特色包点
  {
    id: "p1",
    name: "红油牛肉包",
    description: "香辣浓郁，牛肉鲜嫩多汁，红油秘制调味",
    price: 120,
    image: "https://images.unsplash.com/photo-1649157242862-26d97684065d?q=80&w=800&auto=format&fit=crop",
    category: "包子",
    itemsPerBox: 6,
    isHot: true,
    tags: ["招牌", "微辣"]
  },
  {
    id: "p2",
    name: "茄子素菜包",
    description: "新鲜茄子搭配秘制素馅，清爽不油腻",
    price: 80,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "包子",
    itemsPerBox: 6,
    tags: ["素食"]
  },
  {
    id: "p3",
    name: "酱肉煎包",
    description: "底部金黄酥脆，内馅酱香浓郁，一口爆汁",
    price: 120,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "包子",
    itemsPerBox: 6,
    isHot: true,
    tags: ["煎包"]
  },
  {
    id: "p4",
    name: "玫瑰奶酥包",
    description: "香甜奶酥内馅，融入真实玫瑰花瓣，香气袭人",
    price: 30,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "包子",
    itemsPerBox: 1,
    tags: ["新品", "甜点"]
  },
  {
    id: "p5",
    name: "豆沙包",
    description: "传统工艺熬制红豆沙，细腻绵软，甜度适中",
    price: 30,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "包子",
    itemsPerBox: 1,
    tags: ["经典"]
  },

  // 馒头花卷
  {
    id: "m1",
    name: "香辣花卷",
    description: "层次分明，香辣开胃，松软可口",
    price: 25,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "馒头",
    itemsPerBox: 1,
    tags: ["微辣"]
  },
  {
    id: "m2",
    name: "五香花卷",
    description: "传统五香风味，葱香浓郁，咸香适口",
    price: 25,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "馒头",
    itemsPerBox: 1,
    tags: ["经典"]
  },
  {
    id: "m3",
    name: "白馒头",
    description: "老面发酵，麦香浓郁，口感劲道",
    price: 20,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "馒头",
    itemsPerBox: 1,
    tags: ["主食"]
  },
  {
    id: "m4",
    name: "红糖馒头",
    description: "选用优质红糖，香甜松软，营养健康",
    price: 20,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
    category: "馒头",
    itemsPerBox: 1,
    tags: ["甜点"]
  },
  {
    id: "m5",
    name: "玫瑰千丝卷",
    description: "千层工艺，玫瑰花香，造型精美",
    price: 30,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "馒头",
    itemsPerBox: 1,
    tags: ["特色"]
  },

  // 养生卷类
  {
    id: "r1",
    name: "黑芝麻养生卷",
    description: "浓郁黑芝麻馅，养生滋补，香气扑鼻",
    price: 40,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "点心",
    itemsPerBox: 1,
    tags: ["养生"]
  },
  {
    id: "r2",
    name: "紫薯肉松卷",
    description: "紫薯面皮包裹咸香肉松，口感丰富",
    price: 40,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "点心",
    itemsPerBox: 1,
    tags: ["推荐"]
  },
  {
    id: "r3",
    name: "蔓越莓椰蓉卷",
    description: "酸甜蔓越莓搭配香浓椰蓉，清新美味",
    price: 40,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "点心",
    itemsPerBox: 1,
    tags: ["甜点"]
  },
  {
    id: "r4",
    name: "抹茶红豆沙卷",
    description: "清新抹茶搭配绵密红豆，日式风味",
    price: 40,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
    category: "点心",
    itemsPerBox: 1,
    tags: ["新品"]
  }
];

export const categories = ["全部", "包子", "馒头", "点心"];
