import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductsGrid } from '@/components/product/products-grid'
import { ProductFilters } from '@/components/product/product-filters'
import { ProductsHeader } from '@/components/product/products-header'
import { Skeleton } from '@/components/ui/skeleton'

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    subcategory?: string
    filter?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
    sizes?: string
    colors?: string
    search?: string
    page?: string
  }>
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-[3/4] rounded-lg" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  )
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-6">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="hover:text-foreground">Home</a></li>
              <li>/</li>
              <li className="text-foreground">Products</li>
              {params.category && (
                <>
                  <li>/</li>
                  <li className="text-foreground capitalize">{params.category}</li>
                </>
              )}
            </ol>
          </nav>

          <ProductsHeader params={params} />

          <div className="flex flex-col lg:flex-row gap-8 mt-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <ProductFilters params={params} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <Suspense fallback={<ProductsSkeleton />}>
                <ProductsGrid params={params} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Shop All Products',
  description: 'Browse our complete collection of premium fashion items. Find the perfect pieces to elevate your wardrobe.',
}
