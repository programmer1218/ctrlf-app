import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import AffiliateDisclosure from './AffiliateDisclosure'
import { useAuthStore } from '../../store/authStore'
import { useWishlistStore } from '../../store/wishlistStore'

export default function Layout() {
  const { token, fetchMe } = useAuthStore()
  const { fetchWishlist } = useWishlistStore()

  useEffect(() => {
    if (token) {
      fetchMe()
      fetchWishlist()
    }
  }, [token])

  return (
    <div className="flex flex-col min-h-screen">
      <AffiliateDisclosure />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
