import Link from "next/link";
import StatusBadge from "./StatusBadge";

import type { ProductStatus } from "@/data/products";

type Product = {
  id: string;
  name: string;
  category: string;
  producer: string;
  status: ProductStatus;
  updatedAt: string;
};


export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="
          border rounded-lg p-4 bg-white
          hover:bg-black-50
          transition-all duration-200
          cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-blue-200
        "
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-medium leading-snug text-blue-900">
            {product.name}
          </h3>
          <StatusBadge status={product.status} />
        </div>

        {/* Meta info */}
        <div className="mt-2 text-sm text-gray-600">
          <p>{product.category}</p>
          <p className="text-gray-500">{product.producer}</p>
        </div>

        {/* Footer */}
        <div className="mt-4 text-xs text-gray-500">
          Last updated: {product.updatedAt}
        </div>
      </div>
    </Link>
  );
}
