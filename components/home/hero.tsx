import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative">
      <div className="relative h-[82vh] min-h-[560px] w-full overflow-hidden bg-secondary">
        <Image
          src="/hero.png"
          alt="Model wearing the heavyweight cotton tee and tailored trousers"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-foreground/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-14 md:px-12 md:pb-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-background/90">
            The Autumn Collection
          </p>
          <h1 className="mt-4 max-w-2xl text-balance font-serif text-[2.75rem] font-light leading-[1.02] text-background md:text-7xl">
            Built for the
            <br />
            <span className="italic">long way round</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop?category=Men"
              className="border border-background/80 bg-background/0 px-9 py-3 text-[11px] uppercase tracking-[0.18em] text-background backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
            >
              Shop Men
            </Link>
            <Link
              href="/shop?category=Women"
              className="border border-background/80 px-9 py-3 text-[11px] uppercase tracking-[0.18em] text-background backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
            >
              Shop Women
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
