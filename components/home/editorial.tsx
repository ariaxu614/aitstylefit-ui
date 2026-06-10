import Image from "next/image"
import Link from "next/link"

export function Editorial() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
          <Image
            src="/editorial-1.png"
            alt="Model in a tan overcoat on a sunlit street"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="md:pl-8">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            The Maison Standard
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl leading-tight md:text-4xl">
            Fewer things, made properly
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            We work with a small set of mills who share our obsession with
            quality — long-staple cottons, fully fashioned merino, selvedge
            denim woven on vintage looms. Every piece is designed to be repaired,
            not replaced.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            The result is a wardrobe that earns its place season after season,
            growing more characterful with every wear.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-block bg-primary px-7 py-3.5 text-xs uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Discover the Collection
          </Link>
        </div>
      </div>
    </section>
  )
}
