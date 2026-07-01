"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Check, ChevronLeft } from "lucide-react";
import { Product, formatVND } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetailClient({
  product,
}: {
  product: Product;
}) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size,
      color,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="container-page py-8">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-600"
      >
        <ChevronLeft size={16} /> Quay lại sản phẩm
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`relative h-24 w-20 overflow-hidden rounded-lg border-2 ${
                    activeImage === i
                      ? "border-rose-600"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold text-rose-600">
              {formatVND(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-gray-400 line-through">
                {formatVND(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>

          {/* Color */}
          <div className="mt-7">
            <p className="text-sm font-medium text-gray-900">
              Màu sắc: <span className="text-gray-500">{color}</span>
            </p>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  title={c.name}
                  className={`h-9 w-9 rounded-full border-2 transition ${
                    color === c.name
                      ? "border-rose-600 ring-2 ring-rose-200"
                      : "border-gray-200"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-900">Kích cỡ</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[3rem] rounded-md border px-3 py-2 text-sm font-medium transition ${
                    size === s
                      ? "border-rose-600 bg-rose-600 text-white"
                      : "border-gray-200 text-gray-700 hover:border-rose-400"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-900">Số lượng</p>
            <div className="mt-3 inline-flex items-center rounded-full border border-gray-200">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-gray-600 hover:text-rose-600"
                aria-label="Giảm số lượng"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-gray-600 hover:text-rose-600"
                aria-label="Tăng số lượng"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-rose-700 sm:w-auto"
          >
            {added ? (
              <>
                <Check size={18} /> Đã thêm vào giỏ
              </>
            ) : (
              <>
                <ShoppingBag size={18} /> Thêm vào giỏ
              </>
            )}
          </button>

          <ul className="mt-8 space-y-2 border-t border-gray-100 pt-6 text-sm text-gray-500">
            <li>• Miễn phí vận chuyển cho đơn từ 500.000₫</li>
            <li>• Đổi trả miễn phí trong 30 ngày</li>
            <li>• Chất liệu cao cấp, an toàn cho da</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
