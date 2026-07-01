"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/products", label: "Sản phẩm" },
  { href: "/products?category=Áo", label: "Áo" },
  { href: "/products?category=Đầm", label: "Đầm" },
  { href: "/products?category=Phụ kiện", label: "Phụ kiện" },
];

export default function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <button
          className="md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link href="/" className="text-2xl font-semibold tracking-tight">
          Aurora<span className="text-rose-600">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-rose-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={openDrawer}
          className="relative rounded-full p-2 transition-colors hover:bg-rose-50"
          aria-label="Mở giỏ hàng"
        >
          <ShoppingBag size={22} />
          {totalItems > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-xs font-semibold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-gray-100 bg-white md:hidden">
          <div className="container-page flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-gray-700 hover:text-rose-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
