"use client";

import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-tight">
            Aurora<span className="text-rose-600">.</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
            Thời trang nữ hiện đại, tối giản và thanh lịch. Tôn vinh vẻ đẹp tự
            nhiên của bạn mỗi ngày.
          </p>
          <div className="mt-5 flex gap-3 text-gray-400">
            <Instagram size={20} className="hover:text-rose-600" />
            <Facebook size={20} className="hover:text-rose-600" />
            <Twitter size={20} className="hover:text-rose-600" />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900">Mua sắm</h4>
          <ul className="mt-4 space-y-3 text-sm text-gray-500">
            <li>
              <Link href="/products?category=Áo" className="hover:text-rose-600">
                Áo
              </Link>
            </li>
            <li>
              <Link href="/products?category=Quần" className="hover:text-rose-600">
                Quần
              </Link>
            </li>
            <li>
              <Link href="/products?category=Đầm" className="hover:text-rose-600">
                Đầm
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=Phụ kiện"
                className="hover:text-rose-600"
              >
                Phụ kiện
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900">Hỗ trợ</h4>
          <ul className="mt-4 space-y-3 text-sm text-gray-500">
            <li>Chính sách đổi trả</li>
            <li>Hướng dẫn chọn size</li>
            <li>Vận chuyển & thanh toán</li>
            <li>Liên hệ</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900">Đăng ký nhận tin</h4>
          <p className="mt-4 text-sm text-gray-500">
            Nhận ưu đãi và bộ sưu tập mới nhất.
          </p>
          <form
            className="mt-4 flex"
            action="#"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Email của bạn"
              className="w-full rounded-l-md border border-gray-200 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-r-md bg-rose-600 px-4 text-sm font-medium text-white hover:bg-rose-700"
            >
              Gửi
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-100 py-6">
        <p className="container-page text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Aurora Fashion. Website demo — dữ liệu là
          dữ liệu mẫu (mock).
        </p>
      </div>
    </footer>
  );
}
