import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ShopView } from "@/components/shop/shop-view"

const validCategories = ["Men", "Women", "Essentials", "Outerwear"] as const

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; filter?: string }>
}) {
  const params = await searchParams
  const initialCategory =
    params.category &&
    (validCategories as readonly string[]).includes(params.category)
      ? (params.category as (typeof validCategories)[number])
      : "All"
  const initialNewOnly = params.filter === "new"

  return (
    <>
      <SiteHeader />
      <main>
        <ShopView
          initialCategory={initialCategory}
          initialNewOnly={initialNewOnly}
        />
      </main>
      <SiteFooter />
    </>
  )
}
