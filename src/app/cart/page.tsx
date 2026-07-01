"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/data/products";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const shipping = subtotal >= 500000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center justify-center gap-5 py-24 text-center">
        <ShoppingBag size={56} className="text-gray-300" />
        <h1 className="text-2xl font-semibold">Giỏ hàng của bạn đang trống</h1>
        <p className="text-gray-500">
          Hãy khám phá các bộ sưu tập mới nhất của chúng tôi.
        </p>
        <Link
          href="/products"
          className="rounded-full bg-rose-600 px-7 py-3 text-sm font-medium text-white hover:bg-rose-700"
        >
          Bắt đầu mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <h1 className="mb-8 text-3xl font-semibold">Giỏ hàng</h1>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="divide-y divide-gray-100 border-y border-gray-100">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}-${item.color}`}
                className="flex gap-4 py-5"
              >
                <div className="relative h-32 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-medium hover:text-rose-600"
                    >
                      {item.name}
                    </Link>
                    <span className="font-semibold">
                      {formatVND(item.price * item.quantity)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.color} / {item.size}
                  </p>
                  <p className="text-sm text-gray-400">
                    {formatVND(item.price)} / sản phẩm
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-gray-200">
                      <button
                        className="px-3 py-1.5 text-gray-600 hover:text-rose-600"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity - 1
                          )
                        }
                        aria-label="Giảm số lượng"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        className="px-3 py-1.5 text-gray-600 hover:text-rose-600"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity + 1
                          )
                        }
                        aria-label="Tăng số lượng"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() =>
                        removeItem(item.id, item.size, item.color)
                      }
                      className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-rose-600"
                    >
                      <Trash2 size={16} /> Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
            <h2 className="text-lg font-semibold">Tóm tắt đơn hàng</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển</span>
                <span>
                  {shipping === 0 ? "Miễn phí" : formatVND(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-semibold">
                <span>Tổng cộng</span>
                <span className="text-rose-600">{formatVND(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-full bg-rose-600 py-3 text-center text-sm font-medium text-white hover:bg-rose-700"
            >
              Tiến hành thanh toán
            </Link>
            <Link
              href="/products"
              className="mt-3 block text-center text-sm text-gray-500 hover:text-rose-600"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
