"use client";

import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/data/products";

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
  } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
          isDrawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Giỏ hàng"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-lg font-semibold">Giỏ hàng của bạn</h2>
          <button onClick={closeDrawer} aria-label="Đóng giỏ hàng">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag size={48} className="text-gray-300" />
            <p className="text-gray-500">Giỏ hàng đang trống</p>
            <Link
              href="/products"
              onClick={closeDrawer}
              className="rounded-full bg-rose-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-rose-700"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex gap-3"
                >
                  <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeDrawer}
                        className="text-sm font-medium hover:text-rose-600"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() =>
                          removeItem(item.id, item.size, item.color)
                        }
                        aria-label="Xóa sản phẩm"
                        className="text-gray-400 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {item.color} / {item.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-gray-200">
                        <button
                          className="px-2 py-1 text-gray-600 hover:text-rose-600"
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
                        <span className="w-7 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          className="px-2 py-1 text-gray-600 hover:text-rose-600"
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
                      <span className="text-sm font-semibold">
                        {formatVND(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 px-5 py-4">
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-gray-400">
                Phí vận chuyển được tính ở bước thanh toán.
              </p>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="mt-4 block w-full rounded-full border border-gray-300 py-3 text-center text-sm font-medium hover:border-rose-600 hover:text-rose-600"
              >
                Xem giỏ hàng
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="mt-2 block w-full rounded-full bg-rose-600 py-3 text-center text-sm font-medium text-white hover:bg-rose-700"
              >
                Thanh toán
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
