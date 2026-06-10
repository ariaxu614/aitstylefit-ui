const values = [
  "Natural Fibers",
  "Made in Limited Runs",
  "Repair, Don't Replace",
  "Carbon Neutral Shipping",
  "Lifetime Craftsmanship",
]

export function ValuesBar() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-6 md:px-8">
        {values.map((value) => (
          <span
            key={value}
            className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            {value}
          </span>
        ))}
      </div>
    </section>
  )
}
