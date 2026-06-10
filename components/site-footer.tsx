import Link from "next/link"

const columns = [
  {
    title: "Shop",
    links: ["New Arrivals", "Men", "Women", "Essentials", "Outerwear"],
  },
  {
    title: "Client Care",
    links: ["Contact", "Shipping & Returns", "Size Guide", "Care", "FAQ"],
  },
  {
    title: "Maison",
    links: ["Our Story", "Materials", "Sustainability", "Stockists", "Careers"],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-serif text-2xl tracking-[0.15em]">MAISON RØE</p>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
              Considered garments cut from the finest natural fibers. Made to
              last, designed to be lived in.
            </p>
            <form className="mt-6 flex max-w-sm items-center border-b border-foreground/40 pb-2">
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="text-xs uppercase tracking-[0.12em] text-foreground"
              >
                Subscribe
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="/shop"
                      className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Maison Røe. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/shop" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/shop" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="/shop" className="hover:text-foreground">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
