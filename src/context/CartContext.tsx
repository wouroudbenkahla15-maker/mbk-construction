'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type CartItem = {
  id: number
  nom: string
  prix: number
  quantite: number
  unite: string
  image: string
}

type CartContextType = {
  items: CartItem[]
  addItem: (product: any) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, quantite: number) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (product: any) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantite: item.quantite + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantite: 1 }]
    })
  }

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const updateQuantity = (id: number, quantite: number) => {
    if (quantite <= 0) { removeItem(id); return }
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantite } : item
    ))
  }

  const clearCart = () => setItems([])

  const total = items.reduce((sum, item) => sum + item.prix * item.quantite, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantite, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart doit être utilisé dans CartProvider')
  return context
}
