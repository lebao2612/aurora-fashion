"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/data/products";

type PaymentMethod = "cod" | "bank" | "momo";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [submitting, setSubmitting] = useState(false);

  const shipping = subtotal >= 500000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    // Mock order processing
    const orderId = "AUR" + Math.floor(100000 + Math.random() * 900000);
    setTimeout(() => {
      clearCart();
      router.push(`/checkout/success?order=${orderId}`);
    }, 800);
  };

  if (items.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-semibold">Không có sản phẩm để thanh toán</h1>
        <p className="mt-3 text-gray-500">
          Vui lòng thêm sản phẩm vào giỏ hàng trước.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-rose-600 px-7 py-3 text-sm font-medium text-white hover:bg-rose-700"
        >
          Mua sắm ngay
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <h1 className="mb-8 text-3xl font-semibold">Thanh toán</h1>

      <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-3">
        {/* Form */}
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="mb-4 text-lg font-semibold">Thông tin giao hàng</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Họ và tên *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Số điện thoại *
                </label>
                <input
                  required
                  type="tel"
                  pattern="[0-9]{9,11}"
                  placeholder="0901234567"
                  className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="email@example.com"
                  className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Địa chỉ giao hàng *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                  className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Ghi chú (tùy chọn)
                </label>
                <textarea
                  rows={3}
                  placeholder="Ghi chú cho đơn hàng..."
                  className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-lg font-semibold">
              Phương thức thanh toán
            </h2>
            <div className="space-y-3">
              {[
                {
                  value: "cod" as const,
                  title: "Thanh toán khi nhận hàng (COD)",
                  desc: "Trả tiền mặt khi nhận sản phẩm",
                },
                {
                  value: "bank" as const,
                  title: "Chuyển khoản ngân hàng",
                  desc: "Chuyển khoản qua tài khoản ngân hàng",
                },
                {
                  value: "momo" as const,
                  title: "Ví MoMo",
                  desc: "Thanh toán nhanh qua ví điện tử MoMo",
                },
              ].map((m) => (
                <label
                  key={m.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition ${
                    payment === m.value
                      ? "border-rose-600 bg-rose-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.value}
                    checked={payment === m.value}
                    onChange={() => setPayment(m.value)}
                    className="mt-1 accent-rose-600"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {m.title}
                    </p>
                    <p className="text-xs text-gray-500">{m.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
            <h2 className="text-lg font-semibold">Đơn hàng của bạn</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex gap-3"
                >
                  <div className="relative h-16 w-12 flex-shrink-0 overflow-hidden rounded bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col text-sm">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-gray-500">
                      {item.color} / {item.size} × {item.quantity}
                    </span>
                  </div>
                  <span className="text-sm font-medium">
                    {formatVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính</span>
                <span>{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển</span>
                <span>{shipping === 0 ? "Miễn phí" : formatVND(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-semibold">
                <span>Tổng cộng</span>
                <span className="text-rose-600">{formatVND(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-rose-600 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-700 disabled:opacity-60"
            >
              {submitting ? "Đang xử lý..." : "Đặt hàng"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-400">
              Đây là website demo — không có thanh toán thật.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
