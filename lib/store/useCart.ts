import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  productId:  string
  vendorId:   string
  name:       string
  price:      number
  image:      string
  quantity:   number
}

interface CartStore {
  items:       CartItem[]
  addItem:     (item: CartItem) => void
  removeItem:  (productId: string) => void
  updateQty:   (productId: string, quantity: number) => void
  clearCart:   () => void
  total:       () => number
  itemCount:   () => number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const existing = get().items.find(i => i.productId === item.productId)
        if (existing) {
          set({
            items: get().items.map(i =>
              i.productId === item.productId
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          })
        } else {
          set({ items: [...get().items, item] })
        }
      },

      removeItem: (productId) =>
        set({ items: get().items.filter(i => i.productId !== productId) }),

      updateQty: (productId, quantity) =>
        set({
          items: get().items.map(i =>
            i.productId === productId ? { ...i, quantity } : i
          )
        }),

      clearCart: () => set({ items: [] }),

      total: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      itemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'cart-storage' }
  )
)