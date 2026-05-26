require('dotenv').config()
const express = require('express')
const cors = require('cors')
const rateLimit = require('express-rate-limit')
const connectDB = require('./config/db')

// Routes
const authRoutes = require('./routes/auth.routes')
const productRoutes = require('./routes/product.routes')
const categoryRoutes = require('./routes/category.routes')
const affiliateRoutes = require('./routes/affiliate.routes')
const wishlistRoutes = require('./routes/wishlist.routes')
const blogRoutes = require('./routes/blog.routes')
const adminRoutes = require('./routes/admin.routes')

const app = express()

// Connect DB
connectDB()

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }))
app.use(express.json())

// Global rate limiter
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 200,
  message: { message: 'Too many requests, slow down.' },
}))

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/affiliate', affiliateRoutes)
app.use('/api/wishlist', wishlistRoutes)
app.use('/api/blog', blogRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV }))

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }))

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: err.message || 'Internal server error' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`))

// Start cron
require('./services/cron.service')
