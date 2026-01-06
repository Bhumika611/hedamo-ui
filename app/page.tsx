"use client";

import { useEffect, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SkeletonCard from "@/components/SkeletonCard";
import SearchBar from "@/components/SearchBar";
import Filters from "@/components/Filters";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("date");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => (status ? p.status === status : true))
    .filter((p) => (category ? p.category === category : true))
    .sort((a, b) => {
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return (
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime()
      );
    });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-900">
        Product Disclosures
      </h1>

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <Filters
          status={status}
          category={category}
          onStatusChange={setStatus}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading &&
          Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}

        {!loading && filteredProducts.length === 0 && (
          <div className="col-span-full text-center text-gray-600 mt-12">
            No product disclosures match the selected filters.
          </div>
        )}

        {!loading &&
          filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
      </div>
    </main>
  );
}
