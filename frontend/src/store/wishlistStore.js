import { create } from 'zustand'
import axiosClient from '../api/axiosClient'
import toast from 'react-hot-toast'

export const useWishlistStore = create((set, get) => ({
  items: [],

  fetchWishlist: async () => {
    try {
      const { data } = await axiosClient.get('/wishlist')
      set({ items: data })
    } catch {
      set({ items: [] })
    }
  },

  toggle: async (productId) => {
    const { items } = get()
    const exists = items.some((i) => i._id === productId || i.productId === productId)
    try {
      if (exists) {
        await axiosClient.delete(`/wishlist/${productId}`)
        set({ items: items.filter((i) => i._id !== productId && i.productId !== productId) })
        toast.success('Removed from wishlist')
      } else {
        const { data } = await axiosClient.post(`/wishlist/${productId}`)
        set({ items: [...items, data] })
        toast.success('Added to wishlist')
      }
    } catch (err) {
      if (err.response?.status === 401) toast.error('Please login to save products')
      else toast.error('Something went wrong')
    }
  },

  isInWishlist: (productId) =>
    get().items.some((i) => i._id === productId || i.productId === productId),
}))
