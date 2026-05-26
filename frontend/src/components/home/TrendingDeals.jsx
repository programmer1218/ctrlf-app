import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Zap, ArrowRight } from 'lucide-react'
import axiosClient from '../../api/axiosClient'
import ProductCard from '../product/ProductCard'

const MOCK_PRODUCTS = [
  {
    _id: '1',
    title: 'US POLO ASSN Oversized Graphic Printed Cotton T-Shirt — Navy Blue',
    slug: 'us-polo-oversized-graphic-navy',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    avgRating: 4.5, reviewCount: 8240, isTrending: true,
    offers: [
      { _id: 'o1', platform: 'amazon',   price: 599,  originalPrice: 1299, discountPercent: 54, deliveryInfo: 'Free delivery', rating: 4.5 },
      { _id: 'o2', platform: 'flipkart', price: 649,  originalPrice: 1299, discountPercent: 50, deliveryInfo: 'Free delivery', rating: 4.4 },
    ],
  },
  {
    _id: '2',
    title: 'H&M Slim Fit Round-Neck Cotton T-Shirt — White',
    slug: 'hm-slim-fit-white-tshirt',
    imageUrl: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80',
    avgRating: 4.3, reviewCount: 5120, isTrending: true,
    offers: [
      { _id: 'o3', platform: 'flipkart', price: 499,  originalPrice: 999,  discountPercent: 50, deliveryInfo: 'Free delivery', rating: 4.3 },
      { _id: 'o4', platform: 'amazon',   price: 529,  originalPrice: 999,  discountPercent: 47, deliveryInfo: 'Free delivery', rating: 4.2 },
    ],
  },
  {
    _id: '3',
    title: 'Allen Solly Regular Fit Half Sleeve Polo T-Shirt — Olive Green',
    slug: 'allen-solly-polo-olive-green',
    imageUrl: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&q=80',
    avgRating: 4.4, reviewCount: 3870, isTrending: true,
    offers: [
      { _id: 'o5', platform: 'amazon',   price: 799,  originalPrice: 1799, discountPercent: 56, deliveryInfo: 'Free delivery', rating: 4.4 },
      { _id: 'o6', platform: 'snapdeal', price: 849,  originalPrice: 1799, discountPercent: 53, deliveryInfo: '₹49 delivery', rating: 4.1 },
    ],
  },
  {
    _id: '4',
    title: 'Bewakoof Typography Oversized Drop-Shoulder T-Shirt — Black',
    slug: 'bewakoof-typography-oversized-black',
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80',
    avgRating: 4.2, reviewCount: 12450, isTrending: true,
    offers: [
      { _id: 'o7', platform: 'flipkart', price: 399,  originalPrice: 899,  discountPercent: 56, deliveryInfo: 'Free delivery', rating: 4.2 },
      { _id: 'o8', platform: 'amazon',   price: 429,  originalPrice: 899,  discountPercent: 52, deliveryInfo: 'Free delivery', rating: 4.1 },
    ],
  },
  {
    _id: '5',
    title: 'Levis Slim Fit Half Sleeve Cotton T-Shirt — Sky Blue',
    slug: 'levis-slim-fit-sky-blue',
    imageUrl: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&q=80',
    avgRating: 4.6, reviewCount: 9320, isTrending: true,
    offers: [
      { _id: 'o9',  platform: 'amazon',   price: 899,  originalPrice: 1999, discountPercent: 55, deliveryInfo: 'Free delivery', rating: 4.6 },
      { _id: 'o10', platform: 'flipkart', price: 949,  originalPrice: 1999, discountPercent: 53, deliveryInfo: 'Free delivery', rating: 4.5 },
    ],
  },
  {
    _id: '6',
    title: 'Campus Sutra Boxy Fit Acid Wash Graphic T-Shirt — Off White',
    slug: 'campus-sutra-boxy-acid-wash',
    imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80',
    avgRating: 4.1, reviewCount: 4560, isTrending: false,
    offers: [
      { _id: 'o11', platform: 'snapdeal', price: 449,  originalPrice: 1099, discountPercent: 59, deliveryInfo: 'Free delivery', rating: 4.1 },
      { _id: 'o12', platform: 'amazon',   price: 499,  originalPrice: 1099, discountPercent: 55, deliveryInfo: 'Free delivery', rating: 4.0 },
    ],
  },
  {
    _id: '7',
    title: 'Nike Dri-FIT Full Sleeve Training T-Shirt — Black',
    slug: 'nike-dri-fit-full-sleeve-black',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    avgRating: 4.7, reviewCount: 7890, isTrending: true,
    offers: [
      { _id: 'o13', platform: 'amazon',   price: 1299, originalPrice: 2499, discountPercent: 48, deliveryInfo: 'Free delivery', rating: 4.7 },
      { _id: 'o14', platform: 'flipkart', price: 1349, originalPrice: 2499, discountPercent: 46, deliveryInfo: 'Free delivery', rating: 4.6 },
    ],
  },
  {
    _id: '8',
    title: 'Zara Relaxed Fit Plain Solid Crew Neck T-Shirt — Charcoal Grey',
    slug: 'zara-relaxed-plain-charcoal',
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80',
    avgRating: 4.3, reviewCount: 2980, isTrending: false,
    offers: [
      { _id: 'o15', platform: 'flipkart', price: 699,  originalPrice: 1599, discountPercent: 56, deliveryInfo: 'Free delivery', rating: 4.3 },
      { _id: 'o16', platform: 'snapdeal', price: 749,  originalPrice: 1599, discountPercent: 53, deliveryInfo: '₹49 delivery', rating: 4.0 },
    ],
  },
]

export default function TrendingDeals() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['trending'],
    queryFn: async () => {
      const { data } = await axiosClient.get('/products/trending')
      return data
    },
    placeholderData: MOCK_PRODUCTS,
  })

  const products = isError || !data?.length ? MOCK_PRODUCTS : data

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Zap size={18} className="text-brand-500" fill="currentColor" />
            <h2 className="section-heading">Trending T-shirts</h2>
          </div>
          <p className="font-body text-sm text-ink-500">
            Hottest styles with biggest savings today
          </p>
        </div>
        <Link to="/deals" className="hidden sm:flex items-center gap-1.5 text-sm font-body font-medium text-brand-600 hover:text-brand-700 transition-colors">
          View all deals <ArrowRight size={15} />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="aspect-square bg-ink-100" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-ink-100 rounded w-3/4" />
                <div className="h-3 bg-ink-100 rounded w-1/2" />
                <div className="h-5 bg-ink-100 rounded w-2/3 mt-3" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <div key={product._id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex sm:hidden justify-center">
        <Link to="/deals" className="btn-secondary">View all deals <ArrowRight size={15} /></Link>
      </div>
    </section>
  )
}