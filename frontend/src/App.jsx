import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import ProductDetail from './pages/ProductDetail'
import Category from './pages/Category'
import Compare from './pages/Compare'
import Deals from './pages/Deals'
import Wishlist from './pages/Wishlist'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminLayout from './components/layout/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Products from './pages/admin/Products'
import AddProduct from './pages/admin/AddProduct'
import BlogManager from './pages/admin/BlogManager'
import ClickAnalytics from './pages/admin/ClickAnalytics'
import AdminCategories from './pages/admin/AdminCategories'

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="category/:slug" element={<Category />} />
        <Route path="compare" element={<Compare />} />
        <Route path="deals" element={<Deals />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="blog" element={<BlogManager />} />
        <Route path="analytics" element={<ClickAnalytics />} />
        <Route path="categories" element={<AdminCategories />} />
      </Route>
    </Routes>
  )
}
