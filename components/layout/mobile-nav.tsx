'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight, User, Heart, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface NavLink {
  name: string
  href: string
  children?: { name: string; href: string }[]
}

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  links: NavLink[]
}

export function MobileNav({ isOpen, onClose, links }: MobileNavProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-full max-w-sm bg-background border-r border-border z-50 lg:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <Link href="/" onClick={onClose} className="font-serif text-2xl font-bold">
                  <span className="text-primary">V</span>ELTRIX
                </Link>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-6 w-6" />
                </Button>
              </div>

              {/* Search */}
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-1">
                  {links.map((link) => (
                    <li key={link.name}>
                      {link.children ? (
                        <div>
                          <button
                            onClick={() => setExpandedItem(
                              expandedItem === link.name ? null : link.name
                            )}
                            className="flex items-center justify-between w-full p-3 text-left font-medium hover:bg-accent rounded-lg transition-colors"
                          >
                            {link.name}
                            <ChevronRight className={`h-5 w-5 transition-transform ${
                              expandedItem === link.name ? 'rotate-90' : ''
                            }`} />
                          </button>
                          <AnimatePresence>
                            {expandedItem === link.name && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden ml-4 border-l border-border"
                              >
                                {link.children.map((child) => (
                                  <li key={child.name}>
                                    <Link
                                      href={child.href}
                                      onClick={onClose}
                                      className="block p-3 pl-4 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-r-lg transition-colors"
                                    >
                                      {child.name}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="block p-3 font-medium hover:bg-accent rounded-lg transition-colors"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-border space-y-2">
                <Link href="/auth/login" onClick={onClose}>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <User className="h-5 w-5" />
                    Sign In / Register
                  </Button>
                </Link>
                <Link href="/wishlist" onClick={onClose}>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Heart className="h-5 w-5" />
                    Wishlist
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
