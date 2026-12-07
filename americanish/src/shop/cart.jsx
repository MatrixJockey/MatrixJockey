import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// The cart lives in this browser only (localStorage), so it survives a
// reload or a cancelled checkout. Prices are re-checked by the server.

const KEY = 'americanish-cart'
const CartContext = createContext(null)

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved && Array.isArray(saved.items)) return saved
  } catch {
    /* storage unavailable or corrupt: start empty */
  }
  return { items: [], zone: 'de' }
}

export function CartProvider({ children }) {
  const [state, setState] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable: cart lasts for this visit only */
    }
  }, [state])

  const add = useCallback((line) => {
    setState((s) => {
      const existing = s.items.find((i) => i.priceId === line.priceId)
      const items = existing
        ? s.items.map((i) => (i.priceId === line.priceId ? { ...i, quantity: Math.min(10, i.quantity + 1) } : i))
        : [...s.items, { ...line, quantity: 1 }]
      return { ...s, items }
    })
    setOpen(true)
  }, [])

  const setQuantity = useCallback((priceId, quantity) => {
    setState((s) => ({
      ...s,
      items: quantity <= 0 ? s.items.filter((i) => i.priceId !== priceId) : s.items.map((i) => (i.priceId === priceId ? { ...i, quantity: Math.min(10, quantity) } : i)),
    }))
  }, [])

  const value = useMemo(
    () => ({
      items: state.items,
      zone: state.zone,
      count: state.items.reduce((n, i) => n + i.quantity, 0),
      subtotal: state.items.reduce((n, i) => n + i.amount * i.quantity, 0),
      currency: state.items[0]?.currency ?? 'eur',
      open,
      setOpen,
      add,
      setQuantity,
      setZone: (zone) => setState((s) => ({ ...s, zone })),
      clear: () => setState((s) => ({ ...s, items: [] })),
    }),
    [state, open, add, setQuantity],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
