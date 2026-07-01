"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export default function SuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order") || "AUR000000";

  return (
    <div className="container-page flex flex-col items-center justify-center py-24 text-center">
      <CheckCircle2 size={72} className="text-rose-600" />
      <h1 className="mt-6 text-3xl font-semibold">Đặt hàng thành công!</h1>
      <p className="mt-3 max-w-md text-gray-500">
        Cảm ơn bạn đã mua sắm tại Aurora. Đơn hàng của bạn đang được xử lý và sẽ
        sớm được giao đến.
      </p>

      <div className="mt-8 rounded-xl border border-gray-100 bg-gray-50 px-8 py-5">
        <p className="text-sm text-gray-500">Mã đơn hàng</p>
        <p className="mt-1 text-xl font-semibold tracking-wide text-rose-600">
          {orderId}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/products"
          className="rounded-full bg-rose-600 px-7 py-3 text-sm font-medium text-white hover:bg-rose-700"
        >
          Tiếp tục mua sắm
        </Link>
        <Link
          href="/"
          className="rounded-full border border-gray-300 px-7 py-3 text-sm font-medium text-gray-700 hover:border-rose-600 hover:text-rose-600"
        >
          Về trang chủ
        </Link>
      </div>

      <p className="mt-10 text-xs text-gray-400">
        Đây là đơn hàng demo — không có giao dịch thật nào được thực hiện.
      </p>
    </div>
  );
}
