"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Search, ShoppingBag } from "lucide-react"
import { useCart } from "@/components/cart/cart-provider"

const navLinks = [
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Men", href: "/shop?category=Men" },
  { label: "Women", href: "/shop?category=Women" },
  { label: "Essentials", href: "/shop?category=Essentials" },
  { label: "Outerwear", href: "/shop?category=Outerwear" },
]

export function SiteHeader() {
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-background">
      <div className="bg-primary px-4 py-2.5 text-center text-[10px] uppercase tracking-[0.22em] text-primary-foreground">
        Complimentary shipping &amp; returns on all orders
      </div>
      <div className="flex items-center justify-between border-b border-border px-5 py-5 md:px-10">
        <div className="flex flex-1 items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="text-foreground md:hidden"
          >
            <Menu className="size-5" strokeWidth={1.25} />
          </button>
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          href="/"
          className="flex-1 text-center font-serif text-lg tracking-[0.38em] md:text-xl"
        >
          MAISON RØE
        </Link>

        <div className="flex flex-1 items-center justify-end gap-5">
          <button
            aria-label="Search"
            className="hidden text-foreground/70 transition-colors hover:text-foreground sm:block"
          >
            <Search className="size-[18px]" strokeWidth={1.25} />
          </button>
          <button
            onClick={openCart}
            aria-label={`Open cart with ${count} items`}
            className="relative text-foreground/70 transition-colors hover:text-foreground"
          >
            <ShoppingBag className="size-[18px]" strokeWidth={1.25} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center bg-primary text-[9px] font-medium text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 bg-background transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-5">
          <span className="font-serif text-lg tracking-[0.2em]">MAISON RØE</span>
          <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-border py-4 font-serif text-lg"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
