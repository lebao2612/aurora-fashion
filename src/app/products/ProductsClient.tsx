"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories, Category } from "@/data/products";

type SortOption = "default" | "price-asc" | "price-desc";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<Category | "Tất cả">(
    "Tất cả"
  );
  const [sort, setSort] = useState<SortOption>("default");

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && categories.includes(cat as Category)) {
      setActiveCategory(cat as Category);
    } else {
      setActiveCategory("Tất cả");
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list =
      activeCategory === "Tất cả"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    if (sort === "price-asc") {
      list = list.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, sort]);

  const tabs: (Category | "Tất cả")[] = ["Tất cả", ...categories];

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Tất cả sản phẩm</h1>
        <p className="mt-2 text-sm text-gray-500">
          {filtered.length} sản phẩm
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === tab
                  ? "border-rose-600 bg-rose-600 text-white"
                  : "border-gray-200 text-gray-600 hover:border-rose-400 hover:text-rose-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="rounded-md border border-gray-200 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
        >
          <option value="default">Sắp xếp mặc định</option>
          <option value="price-asc">Giá: Thấp đến cao</option>
          <option value="price-desc">Giá: Cao đến thấp</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-gray-500">
          Không có sản phẩm nào trong danh mục này.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
