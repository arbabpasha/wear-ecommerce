import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductDetail } from '@/components/product/product-detail'
import { RelatedProducts } from '@/components/product/related-products'
import { getProductBySlug, PRODUCTS } from '@/lib/products'
import type { Metadata } from 'next'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  
  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images,
    },
  }
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-8">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="hover:text-foreground">Home</a></li>
              <li>/</li>
              <li><a href="/products" className="hover:text-foreground">Products</a></li>
              <li>/</li>
              <li><a href={`/products?category=${product.category}`} className="hover:text-foreground capitalize">{product.category}</a></li>
              <li>/</li>
              <li className="text-foreground truncate max-w-[200px]">{product.name}</li>
            </ol>
          </nav>

          <ProductDetail product={product} />
        </div>

        <RelatedProducts currentProduct={product} />
      </main>
      <Footer />
    </>
  )
}
