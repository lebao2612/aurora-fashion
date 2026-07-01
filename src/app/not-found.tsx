import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center justify-center py-28 text-center">
      <p className="text-6xl font-semibold text-rose-600">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Không tìm thấy trang</h1>
      <p className="mt-3 text-gray-500">
        Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-rose-600 px-7 py-3 text-sm font-medium text-white hover:bg-rose-700"
      >
        Về trang chủ
      </Link>
    </div>
  );
}
