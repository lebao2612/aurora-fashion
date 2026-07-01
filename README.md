# Aurora — Website Thời Trang (Demo)

Aurora là một **website thương mại điện tử demo** cho cửa hàng thời trang nữ, được xây dựng bằng **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

> ⚠️ **Lưu ý:** Đây là dự án DEMO. Toàn bộ dữ liệu sản phẩm là **dữ liệu mẫu (mock)** được lưu trong code, **không có database thật** và **không có thanh toán thật**. Quy trình mua hàng (giỏ hàng, thanh toán, xác nhận đơn) hoạt động đầy đủ nhưng chỉ mang tính mô phỏng.

## Tính năng

- **Trang chủ** (`/`): hero banner, danh mục nổi bật, sản phẩm nổi bật, đăng ký nhận tin.
- **Danh sách sản phẩm** (`/products`): lưới sản phẩm, lọc theo danh mục (Áo / Quần / Đầm / Phụ kiện) và sắp xếp theo giá — toàn bộ xử lý phía client.
- **Chi tiết sản phẩm** (`/products/[slug]`): thư viện ảnh, chọn size, chọn màu, chọn số lượng, nút "Thêm vào giỏ".
- **Giỏ hàng** (`/cart` + drawer trượt): xem, đổi số lượng, xóa sản phẩm, tính tạm tính. Lưu trong **localStorage**.
- **Thanh toán** (`/checkout`): form thông tin giao hàng + phương thức thanh toán (mock) → chuyển tới trang xác nhận đơn `/checkout/success`.
- **Toàn cục**: navbar có badge đếm số lượng giỏ hàng, footer.

## Công nghệ

- Next.js 14.2.35 (App Router)
- TypeScript
- Tailwind CSS
- lucide-react (icon)
- Cart state qua React Context + localStorage
- Hình ảnh từ Unsplash & Picsum (qua `next/image`)

## Cách chạy

Yêu cầu: **Node.js 18+** (khuyến nghị Node 20/24) và **npm**.

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy ở chế độ phát triển
npm run dev
```

Mở trình duyệt tại: **http://localhost:3001**

### Các lệnh khác

```bash
npm run build   # Build production
npm run start   # Chạy bản production (cổng 3001)
npm run lint    # Kiểm tra ESLint
```

## Cấu trúc thư mục

```
src/
├── app/
│   ├── layout.tsx              # Layout gốc (Navbar, Footer, CartProvider, CartDrawer)
│   ├── page.tsx                # Trang chủ
│   ├── products/               # Danh sách + chi tiết sản phẩm
│   ├── cart/                   # Trang giỏ hàng
│   └── checkout/               # Thanh toán + trang thành công
├── components/                 # Navbar, Footer, CartDrawer, ProductCard
├── context/CartContext.tsx     # Quản lý state giỏ hàng
└── data/products.ts            # Dữ liệu sản phẩm mẫu (mock)
```

## Dữ liệu

Tất cả sản phẩm nằm trong `src/data/products.ts` (~12 sản phẩm, tên tiếng Việt, giá VND). Bạn có thể chỉnh sửa file này để thêm/bớt sản phẩm.

---

© Aurora Fashion — Dự án demo.
