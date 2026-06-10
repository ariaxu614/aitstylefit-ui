import Image from "next/image"
import Link from "next/link"
import { formatPrice, type Product } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-opacity duration-500 group-hover:opacity-90"
        />
      </div>
      <div className="mt-4 text-center">
        <h3 className="font-serif text-base leading-tight">{product.name}</h3>
        <p className="mt-1.5 text-[13px] tabular-nums text-muted-foreground">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  )
}
