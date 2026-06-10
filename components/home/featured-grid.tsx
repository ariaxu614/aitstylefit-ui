import Link from "next/link"
import { products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

export function FeaturedGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 md:px-8">
      <div className="flex items-end justify-between border-b border-border pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Just In
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl">
            New This Season
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden border-b border-foreground pb-1 text-xs uppercase tracking-[0.15em] md:inline-block"
        >
          View All
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-10 text-center md:hidden">
        <Link
          href="/shop"
          className="inline-block border-b border-foreground pb-1 text-xs uppercase tracking-[0.15em]"
        >
          View All
        </Link>
      </div>
    </section>
  )
}
