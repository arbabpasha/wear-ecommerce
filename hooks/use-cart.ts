import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product } from '@/types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  
  // Actions
  addItem: (product: Product, quantity: number, size: string, color: string) => void
  removeItem: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  
  // Computed
  getItemCount: () => number
  getSubtotal: () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity, size, color) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            item => item.productId === product.id && item.size === size && item.color === color
          )
          
          if (existingIndex > -1) {
            const newItems = [...state.items]
            newItems[existingIndex].quantity += quantity
            return { items: newItems }
          }
          
          return {
            items: [...state.items, { productId: product.id, product, quantity, size, color }]
          }
        })
      },
      
      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            item => !(item.productId === productId && item.size === size && item.color === color)
          )
        }))
      },
      
      updateQuantity: (productId, size, color, quantity) => {
        set((state) => ({
          items: state.items.map(item => 
            item.productId === productId && item.size === size && item.color === color
              ? { ...item, quantity: Math.max(0, quantity) }
              : item
          ).filter(item => item.quantity > 0)
        }))
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      
      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
      
      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.priceInCents * item.quantity,
          0
        )
      },
    }),
    {
      name: 'veltrix-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
