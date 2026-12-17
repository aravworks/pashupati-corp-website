"use client";

import { useMemo, useState } from "react";
import type { ProductRecord } from "@/types/catalogue";
import { ProductCard } from "./ProductCard";

interface DivisionCatalogViewProps {
  products: ProductRecord[];
  divisionLabel: string;
}

export function DivisionCatalogView({ products, divisionLabel }: DivisionCatalogViewProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div>
      {/* Accessible Category Filter Tabs */}
      <div
        role="tablist"
        aria-label={`Filter ${divisionLabel} by category`}
        className="flex flex-wrap gap-2 border-b border-hairline pb-5"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-10 rounded-sm border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                active
                  ? "border-brown bg-brown text-ivory"
                  : "border-hairline bg-ivory text-brown hover:bg-sand"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
