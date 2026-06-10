"use client"

import { useMemo, useState } from "react"
import { products, type Product } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

const categories = ["All", "Men", "Women", "Essentials", "Outerwear"] as const
type Category = (typeof categories)[number]

const sorts = [
  { label: "Newest", value: "new" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
] as const

export function ShopView({
  initialCategory = "All",
  initialNewOnly = false,
}: {
  initialCategory?: Category
  initialNewOnly?: boolean
}) {
  const [category, setCategory] = useState<Category>(initialCategory)
  const [newOnly, setNewOnly] = useState(initialNewOnly)
  const [sort, setSort] = useState<(typeof sorts)[number]["value"]>("new")

  const filtered = useMemo(() => {
    let list: Product[] = [...products]
    if (category !== "All") list = list.filter((p) => p.category === category)
    if (newOnly) list = list.filter((p) => p.isNew)
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price)
    if (sort === "new")
      list.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0))
    return list
  }, [category, newOnly, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 md:px-8">
      <div className="border-b border-border pb-8 pt-12 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          The Collection
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">Shop All</h1>
        <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
          Timeless garments built from natural fibers and made to be lived in.
        </p>
      </div>

      <div className="sticky top-[105px] z-30 -mx-4 mt-6 flex flex-col gap-4 bg-background/90 px-4 py-4 backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors ${
                category === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground/80 hover:border-foreground"
              }`}
            >
              {c}
            </button>
          ))}
          <button
            onClick={() => setNewOnly((v) => !v)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors ${
              newOnly
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-foreground/80 hover:border-foreground"
            }`}
          >
            New Only
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="sort"
            className="text-xs uppercase tracking-[0.12em] text-muted-foreground"
          >
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-sm border border-border bg-background px-3 py-2 text-xs outline-none focus:border-foreground"
          >
            {sorts.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mb-6 mt-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "Style" : "Styles"}
      </p>

      {filtered.length === 0 ? (
        <p className="py-24 text-center text-muted-foreground">
          No pieces match these filters.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
