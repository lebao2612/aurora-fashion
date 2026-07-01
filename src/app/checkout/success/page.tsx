import { Suspense } from "react";
import SuccessClient from "./SuccessClient";

export const metadata = {
  title: "Đặt hàng thành công — Aurora",
};

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-24 text-center text-gray-400">
          Đang tải...
        </div>
      }
    >
      <SuccessClient />
    </Suspense>
  );
}
