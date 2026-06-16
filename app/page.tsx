import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HeroBanner } from '@/components/home/hero-banner'
import { FeaturedCollections } from '@/components/home/featured-collections'
import { TrendingProducts } from '@/components/home/trending-products'
import { NewArrivals } from '@/components/home/new-arrivals'
import { BestSellers } from '@/components/home/best-sellers'
import { SeasonalSale } from '@/components/home/seasonal-sale'
import { BrandStory } from '@/components/home/brand-story'
import { CustomerReviews } from '@/components/home/customer-reviews'
import { Newsletter } from '@/components/home/newsletter'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <FeaturedCollections />
        <TrendingProducts />
        <NewArrivals />
        <SeasonalSale />
        <BestSellers />
        <BrandStory />
        <CustomerReviews />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
