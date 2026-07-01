export type Category = "Áo" | "Quần" | "Đầm" | "Phụ kiện";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  featured?: boolean;
}

export const categories: Category[] = ["Áo", "Quần", "Đầm", "Phụ kiện"];

export const products: Product[] = [
  {
    id: "1",
    slug: "ao-so-mi-lua-aurora",
    name: "Áo sơ mi lụa Aurora",
    category: "Áo",
    price: 590000,
    oldPrice: 790000,
    description:
      "Áo sơ mi chất liệu lụa mềm mại, form dáng thanh lịch, phù hợp cho cả công sở và dạo phố. Đường may tinh tế, lên dáng sang trọng.",
    images: [
      "https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Trắng", hex: "#f8fafc" },
      { name: "Hồng phấn", hex: "#fbcfe8" },
    ],
    featured: true,
  },
  {
    id: "2",
    slug: "ao-thun-basic-cotton",
    name: "Áo thun basic cotton",
    category: "Áo",
    price: 250000,
    description:
      "Áo thun cotton 100% co giãn thoáng mát, kiểu dáng tối giản dễ phối đồ. Item must-have cho tủ đồ mỗi ngày.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Đen", hex: "#1f2937" },
      { name: "Trắng", hex: "#f8fafc" },
      { name: "Be", hex: "#e7d8c9" },
    ],
    featured: true,
  },
  {
    id: "3",
    slug: "ao-khoac-blazer-thanh-lich",
    name: "Áo khoác blazer thanh lịch",
    category: "Áo",
    price: 890000,
    oldPrice: 1190000,
    description:
      "Blazer dáng suông hiện đại, chất vải dày dặn giữ form tốt. Mặc đi làm hay sự kiện đều cuốn hút và chuyên nghiệp.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=800&q=80",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Be", hex: "#e7d8c9" },
      { name: "Xám", hex: "#9ca3af" },
    ],
  },
  {
    id: "4",
    slug: "quan-jeans-ong-rong",
    name: "Quần jeans ống rộng",
    category: "Quần",
    price: 650000,
    description:
      "Quần jeans ống rộng phong cách Hàn Quốc, tôn dáng và che khuyết điểm. Chất denim mềm, bền màu sau nhiều lần giặt.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    ],
    sizes: ["26", "27", "28", "29", "30"],
    colors: [
      { name: "Xanh nhạt", hex: "#93c5fd" },
      { name: "Xanh đậm", hex: "#1e3a8a" },
    ],
    featured: true,
  },
  {
    id: "5",
    slug: "quan-au-tay-thanh-lich",
    name: "Quần âu tây thanh lịch",
    category: "Quần",
    price: 480000,
    oldPrice: 620000,
    description:
      "Quần âu dáng đứng, cạp cao tôn vòng eo. Chất liệu chống nhăn, lý tưởng cho môi trường công sở năng động.",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Đen", hex: "#1f2937" },
      { name: "Nâu", hex: "#78350f" },
    ],
  },
  {
    id: "6",
    slug: "chan-vay-chu-a",
    name: "Chân váy chữ A",
    category: "Quần",
    price: 390000,
    description:
      "Chân váy chữ A nữ tính, độ dài vừa phải dễ phối với áo thun hay sơ mi. Phù hợp đi học, đi làm và dạo phố.",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800&q=80",
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800&q=80",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Hồng", hex: "#f9a8d4" },
      { name: "Đen", hex: "#1f2937" },
    ],
  },
  {
    id: "7",
    slug: "dam-maxi-hoa-nhi",
    name: "Đầm maxi hoa nhí",
    category: "Đầm",
    price: 750000,
    oldPrice: 980000,
    description:
      "Đầm maxi họa tiết hoa nhí lãng mạn, chất vải voan bay bổng. Hoàn hảo cho những buổi dạo biển hay tiệc ngoài trời.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Hồng hoa", hex: "#fbcfe8" },
      { name: "Xanh hoa", hex: "#bfdbfe" },
    ],
    featured: true,
  },
  {
    id: "8",
    slug: "dam-cong-so-thanh-lich",
    name: "Đầm công sở thanh lịch",
    category: "Đầm",
    price: 680000,
    description:
      "Đầm body dáng ôm tôn đường cong, thiết kế tối giản mà sang trọng. Lựa chọn lý tưởng cho quý cô công sở hiện đại.",
    images: [
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=800&q=80",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Đỏ đô", hex: "#9f1239" },
      { name: "Đen", hex: "#1f2937" },
    ],
  },
  {
    id: "9",
    slug: "dam-du-tiec-sang-trong",
    name: "Đầm dự tiệc sang trọng",
    category: "Đầm",
    price: 1290000,
    oldPrice: 1690000,
    description:
      "Đầm dạ hội thiết kế cầu kỳ, chất liệu cao cấp ánh nhẹ. Giúp bạn tỏa sáng trong mọi buổi tiệc quan trọng.",
    images: [
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=800&q=80",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Hồng nhạt", hex: "#fbcfe8" },
      { name: "Đen", hex: "#1f2937" },
    ],
  },
  {
    id: "10",
    slug: "tui-xach-da-cao-cap",
    name: "Túi xách da cao cấp",
    category: "Phụ kiện",
    price: 990000,
    description:
      "Túi xách da thật thiết kế tinh tế, ngăn chứa rộng rãi. Phụ kiện hoàn thiện mọi bộ trang phục một cách đẳng cấp.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    ],
    sizes: ["Freesize"],
    colors: [
      { name: "Nâu", hex: "#78350f" },
      { name: "Đen", hex: "#1f2937" },
    ],
    featured: true,
  },
  {
    id: "11",
    slug: "khan-lua-hoa-tiet",
    name: "Khăn lụa họa tiết",
    category: "Phụ kiện",
    price: 290000,
    oldPrice: 390000,
    description:
      "Khăn lụa mềm mại với họa tiết nghệ thuật, nhiều cách biến tấu phong cách. Điểm nhấn tinh tế cho mọi outfit.",
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&q=80",
    ],
    sizes: ["Freesize"],
    colors: [
      { name: "Hồng", hex: "#f9a8d4" },
      { name: "Xanh", hex: "#a5b4fc" },
    ],
  },
  {
    id: "12",
    slug: "kinh-mat-thoi-trang",
    name: "Kính mát thời trang",
    category: "Phụ kiện",
    price: 350000,
    description:
      "Kính mát gọng kim loại sang trọng, chống tia UV400. Vừa bảo vệ mắt vừa nâng tầm phong cách cá nhân.",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    ],
    sizes: ["Freesize"],
    colors: [
      { name: "Đen", hex: "#1f2937" },
      { name: "Nâu", hex: "#78350f" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
}
