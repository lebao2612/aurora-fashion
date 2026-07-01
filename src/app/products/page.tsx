import { Suspense } from "react";
import ProductsClient from "./ProductsClient";

export const metadata = {
  title: "Sản phẩm — Aurora",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-20 text-center text-gray-400">
          Đang tải sản phẩm...
        </div>
      }
    >
      <ProductsClient />
    </Suspense>
  );
}
