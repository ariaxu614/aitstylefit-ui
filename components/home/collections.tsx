import Image from "next/image"
import Link from "next/link"

const collections = [
  {
    title: "Menswear",
    description: "Heritage staples, refined",
    image: "/collection-men.png",
    href: "/shop?category=Men",
  },
  {
    title: "Womenswear",
    description: "Effortless, considered pieces",
    image: "/collection-women.png",
    href: "/shop?category=Women",
  },
]

export function Collections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid gap-4 md:grid-cols-2">
        {collections.map((c) => (
          <Link key={c.title} href={c.href} className="group relative block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
              <Image
                src={c.image || "/placeholder.svg"}
                alt={c.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/35 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h2 className="font-serif text-3xl text-background md:text-4xl">
                  {c.title}
                </h2>
                <p className="mt-1 text-sm text-background/85">
                  {c.description}
                </p>
                <span className="mt-4 inline-block border-b border-background pb-1 text-xs uppercase tracking-[0.15em] text-background">
                  Explore
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
