"use client"

import Image from "next/image"
import { useState } from "react"
import { Check, Minus, Plus } from "lucide-react"
import { useCart } from "@/components/cart/cart-provider"
import { formatPrice, type Product } from "@/lib/products"

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState(false)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    if (!size) {
      setError(true)
      return
    }
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        color,
        size,
      },
      quantity,
    )
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      <div className="md:sticky md:top-32 md:self-start">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-secondary">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {product.isNew && (
          <span className="absolute left-4 top-4 bg-background/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.15em]">
            New
          </span>
        )}
        </div>
      </div>

      <div className="md:py-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {product.category}
        </p>
        <h1 className="mt-2 font-serif text-3xl md:text-4xl">{product.name}</h1>
        <p className="mt-3 text-lg tabular-nums">{formatPrice(product.price)}</p>

        <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        {/* Color */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.15em]">Color</span>
            <span className="text-xs text-muted-foreground">{color}</span>
          </div>
          <div className="mt-3 flex gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                className={`flex size-9 items-center justify-center rounded-full border transition-all ${
                  color === c.name
                    ? "border-foreground"
                    : "border-border hover:border-foreground/50"
                }`}
              >
                <span
                  className="size-6 rounded-full border border-border"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.15em]">Size</span>
            <button className="text-xs text-muted-foreground underline underline-offset-2">
              Size Guide
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSize(s)
                  setError(false)
                }}
                className={`min-w-12 rounded-sm border px-4 py-3 text-sm transition-colors ${
                  size === s
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {error && (
            <p className="mt-2 text-xs text-destructive">
              Please select a size.
            </p>
          )}
        </div>

        {/* Quantity + Add */}
        <div className="mt-8 flex gap-3">
          <div className="flex items-center rounded-sm border border-border">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex size-12 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center tabular-nums">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="flex size-12 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button
            onClick={handleAdd}
            className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-primary py-4 text-xs font-medium uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            {added ? (
              <>
                <Check className="size-4" /> Added to Bag
              </>
            ) : (
              <>Add to Bag — {formatPrice(product.price * quantity)}</>
            )}
          </button>
        </div>

        {/* Details */}
        <div className="mt-10 border-t border-border pt-6">
          <h2 className="text-xs uppercase tracking-[0.15em]">Details</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {product.details.map((d) => (
              <li
                key={d}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>Free shipping over $200</p>
          <p>30-day returns</p>
          <p>Lifetime repairs</p>
          <p>Carbon neutral delivery</p>
        </div>
      </div>
    </div>
  )
}
