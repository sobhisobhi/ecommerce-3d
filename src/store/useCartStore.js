import { create } from 'zustand';

// Zustand = useState global, sans Provider React
const useCartStore = create((set, get) => ({

  // ── Etat ────────────────────────────────────
  selectedColor:   '#FFFFFF',
  selectedProduct: 'shoe',
  cartItems:       [],

  // ── Actions ─────────────────────────────────
  setColor:   (color)   => set({ selectedColor: color }),
  setProduct: (product) => set({ selectedProduct: product }),

  addToCart: (item) =>
    set(state => ({
      cartItems: [...state.cartItems, {...item, id:    Date.now(),
        color: state.selectedColor
      }]
    })),

  removeFromCart: (id) =>
    set(state => ({
      cartItems: state.cartItems.filter(i => i.id !== id)
    })),

  // Valeur calculee (comme un computed)
  getTotalPrice: () =>
    get().cartItems.reduce((sum, i) => sum + i.price, 0),
}));

export default useCartStore;