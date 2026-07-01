import Image from "next/image";
import Link from "next/link";
import { Product, formatVND } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.oldPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs uppercase tracking-wide text-gray-400">
          {product.category}
        </p>
        <h3 className="mt-1 text-sm font-medium text-gray-900 group-hover:text-rose-600">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-900">
            {formatVND(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatVND(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
