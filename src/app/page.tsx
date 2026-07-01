import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, categories } from "@/data/products";

const categoryImages: Record<string, string> = {
  Áo: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
  Quần: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
  Đầm: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
  "Phụ kiện":
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
};

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[70vh] min-h-[480px] w-full">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
            alt="Bộ sưu tập Aurora"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
          <div className="container-page absolute inset-0 flex flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-widest text-rose-200">
              Bộ sưu tập mới 2026
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Vẻ đẹp tối giản, phong cách vượt thời gian
            </h1>
            <p className="mt-4 max-w-md text-base text-gray-100">
              Khám phá những thiết kế thanh lịch tôn vinh nét đẹp tự nhiên của
              bạn.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-700"
              >
                Mua sắm ngay <ArrowRight size={18} />
              </Link>
              <Link
                href="/products?category=Đầm"
                className="inline-flex items-center rounded-full bg-white/90 px-7 py-3 text-sm font-medium text-gray-900 transition-colors hover:bg-white"
              >
                Bộ sưu tập đầm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-b border-gray-100">
        <div className="container-page grid grid-cols-1 gap-6 py-8 sm:grid-cols-3">
          {[
            { icon: Truck, title: "Miễn phí vận chuyển", desc: "Cho đơn từ 500K" },
            {
              icon: RefreshCw,
              title: "Đổi trả 30 ngày",
              desc: "Dễ dàng & nhanh chóng",
            },
            {
              icon: ShieldCheck,
              title: "Thanh toán an toàn",
              desc: "Bảo mật tuyệt đối",
            },
          ].map((b) => (
            <div key={b.title} className="flex items-center gap-3">
              <b.icon className="text-rose-600" size={26} />
              <div>
                <p className="text-sm font-semibold text-gray-900">{b.title}</p>
                <p className="text-xs text-gray-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Danh mục nổi bật</h2>
            <p className="mt-2 text-sm text-gray-500">
              Tìm phong cách của riêng bạn
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/products?category=${encodeURIComponent(cat)}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl"
            >
              <Image
                src={categoryImages[cat]}
                alt={cat}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />
              <span className="absolute bottom-4 left-4 text-lg font-semibold text-white">
                {cat}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Sản phẩm nổi bật</h2>
            <p className="mt-2 text-sm text-gray-500">
              Những thiết kế được yêu thích nhất
            </p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-rose-600 hover:gap-2 sm:inline-flex"
          >
            Xem tất cả <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter band */}
      <section className="bg-rose-600">
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="max-w-2xl text-2xl font-semibold text-white sm:text-3xl">
            Đăng ký để nhận ưu đãi 10% cho đơn hàng đầu tiên
          </h2>
          <form
            className="flex w-full max-w-md"
            action="#"
            method="get"
          >
            <input
              type="email"
              required
              placeholder="Nhập email của bạn"
              className="w-full rounded-l-full px-5 py-3 text-sm text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-black"
            >
              Đăng ký
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
