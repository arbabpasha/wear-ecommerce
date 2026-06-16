'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X,
  ChevronDown 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/hooks/use-cart'
import { useWishlist } from '@/hooks/use-wishlist'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme-toggle'
import { MobileNav } from './mobile-nav'
import { CartSidebar } from '@/components/cart/cart-sidebar'
import { SearchDialog } from './search-dialog'

const navLinks = [
  { 
    name: 'Shop', 
    href: '/products',
    children: [
      { name: 'All Products', href: '/products' },
      { name: 'New Arrivals', href: '/products?filter=new' },
      { name: 'Best Sellers', href: '/products?filter=bestseller' },
      { name: 'On Sale', href: '/products?filter=sale' },
    ]
  },
  { 
    name: 'Men', 
    href: '/products?category=men',
    children: [
      { name: 'All Menswear', href: '/products?category=men' },
      { name: 'Shirts', href: '/products?category=men&subcategory=shirts' },
      { name: 'Blazers', href: '/products?category=men&subcategory=blazers' },
      { name: 'Pants', href: '/products?category=men&subcategory=pants' },
      { name: 'Sweaters', href: '/products?category=men&subcategory=sweaters' },
    ]
  },
  { 
    name: 'Women', 
    href: '/products?category=women',
    children: [
      { name: 'All Womenswear', href: '/products?category=women' },
      { name: 'Dresses', href: '/products?category=women&subcategory=dresses' },
      { name: 'Tops', href: '/products?category=women&subcategory=tops' },
      { name: 'Pants', href: '/products?category=women&subcategory=pants' },
      { name: 'Skirts', href: '/products?category=women&subcategory=skirts' },
    ]
  },
  { 
    name: 'Premium', 
    href: '/products?category=premium',
    children: [
      { name: 'All Premium', href: '/products?category=premium' },
      { name: 'Outerwear', href: '/products?category=premium&subcategory=outerwear' },
      { name: 'Shoes', href: '/products?category=premium&subcategory=shoes' },
    ]
  },
  { name: 'Accessories', href: '/products?category=accessories' },
]

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  
  const cart = useCart()
  const wishlist = useWishlist()
  
  const itemCount = cart.getItemCount()
  const wishlistCount = wishlist.items.length

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border' 
            : 'bg-transparent'
        )}
      >
        {/* Top bar */}
        <div className="hidden lg:block bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-1.5">
            <p className="text-center text-xs font-medium tracking-wide">
              Free shipping on orders over $200 | New customers get 10% off with code WELCOME10
            </p>
          </div>
        </div>

        {/* Main header */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="font-serif text-2xl lg:text-3xl font-bold tracking-tight">
                <span className="text-primary">V</span>ELTRIX
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors',
                      'hover:text-primary',
                      pathname === link.href ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    {link.name}
                    {link.children && (
                      <ChevronDown className={cn(
                        'h-4 w-4 transition-transform',
                        activeDropdown === link.name && 'rotate-180'
                      )} />
                    )}
                  </Link>
                  
                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 pt-2"
                      >
                        <div className="bg-card border border-border rounded-lg shadow-lg py-2 min-w-[200px]">
                          {link.children.map((child) => (
                            <Link
                              key={child.name}
                              href={child.href}
                              className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex"
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
              
              <ThemeToggle />
              
              <Link href="/wishlist">
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="h-5 w-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                      {wishlistCount}
                    </span>
                  )}
                  <span className="sr-only">Wishlist</span>
                </Button>
              </Link>
              
              <Link href="/auth/login" className="hidden sm:block">
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Button>
              </Link>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={cart.openCart}
                className="relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
      />

      {/* Cart Sidebar */}
      <CartSidebar />

      {/* Search Dialog */}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />

      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-28" />
    </>
  )
}
