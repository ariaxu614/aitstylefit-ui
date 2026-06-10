import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/home/hero"
import { ValuesBar } from "@/components/home/values-bar"
import { Collections } from "@/components/home/collections"
import { FeaturedGrid } from "@/components/home/featured-grid"
import { Editorial } from "@/components/home/editorial"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ValuesBar />
        <Collections />
        <FeaturedGrid />
        <Editorial />
      </main>
      <SiteFooter />
    </>
  )
}
