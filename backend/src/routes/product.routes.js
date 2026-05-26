const express = require('express')
const { Product, ProductOffer, Category } = require('../models')
const { adminAuth, optionalAuth } = require('../middleware/auth.middleware')

const router = express.Router()

// Helper: attach offers to products
const withOffers = async (products) => {
  const ids = products.map((p) => p._id)
  const offers = await ProductOffer.find({ productId: { $in: ids } })
  return products.map((p) => ({
    ...p.toObject(),
    offers: offers.filter((o) => o.productId.toString() === p._id.toString()),
  }))
}

// GET /api/products — search + filter
router.get('/', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, platform, minRating, sort, page = 1, limit = 24 } = req.query
    let query = {}

    if (q) query.$text = { $search: q }

    // Category filter
    if (category) {
      const cat = await Category.findOne({ slug: category })
      if (cat) query.categoryId = cat._id
    }
    if (minRating) query.avgRating = { $gte: parseFloat(minRating) }

    let products = await Product.find(query)
      .populate('categoryId', 'name slug')
      .sort(q ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
      .lean()

    // Attach offers
    const ids = products.map((p) => p._id)
    let offers = await ProductOffer.find({ productId: { $in: ids } }).lean()

    // Price / platform filter on offers
    if (minPrice || maxPrice || platform) {
      offers = offers.filter((o) => {
        if (platform && o.platform !== platform) return false
        if (minPrice && o.price < parseFloat(minPrice)) return false
        if (maxPrice && o.price > parseFloat(maxPrice)) return false
        return true
      })
      const validProductIds = new Set(offers.map((o) => o.productId.toString()))
      products = products.filter((p) => validProductIds.has(p._id.toString()))
    }

    // Attach and sort
    const result = products.map((p) => ({
      ...p,
      category: p.categoryId,
      offers: offers.filter((o) => o.productId.toString() === p._id.toString()),
    }))

    // Sorting
    if (sort === 'price_asc') result.sort((a, b) => Math.min(...a.offers.map((o) => o.price)) - Math.min(...b.offers.map((o) => o.price)))
    if (sort === 'price_desc') result.sort((a, b) => Math.min(...b.offers.map((o) => o.price)) - Math.min(...a.offers.map((o) => o.price)))
    if (sort === 'rating') result.sort((a, b) => b.avgRating - a.avgRating)
    if (sort === 'discount') result.sort((a, b) => Math.max(...b.offers.map((o) => o.discountPercent || 0)) - Math.max(...a.offers.map((o) => o.discountPercent || 0)))

    const skip = (parseInt(page) - 1) * parseInt(limit)
    res.json(result.slice(skip, skip + parseInt(limit)))
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// GET /api/products/trending
router.get('/trending', async (req, res) => {
  try {
    const products = await Product.find({ isTrending: true }).limit(12).lean()
    const ids = products.map((p) => p._id)
    const offers = await ProductOffer.find({ productId: { $in: ids } }).lean()
    res.json(products.map((p) => ({ ...p, offers: offers.filter((o) => o.productId.toString() === p._id.toString()) })))
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// GET /api/products/compare?ids=a,b,c
router.get('/compare', async (req, res) => {
  try {
    const ids = req.query.ids?.split(',').filter(Boolean)
    if (!ids?.length) return res.status(400).json({ message: 'ids required' })
    const products = await Product.find({ _id: { $in: ids } }).lean()
    const offers = await ProductOffer.find({ productId: { $in: ids } }).lean()
    res.json(products.map((p) => ({ ...p, offers: offers.filter((o) => o.productId.toString() === p._id.toString()) })))
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate('categoryId', 'name slug').lean()
    if (!product) return res.status(404).json({ message: 'Product not found' })
    const offers = await ProductOffer.find({ productId: product._id }).lean()
    res.json({ ...product, category: product.categoryId, offers })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// POST /api/products [admin]
router.post('/', adminAuth, async (req, res) => {
  try {
    const { offers, ...productData } = req.body
    const product = await Product.create(productData)
    if (offers?.length) {
      await ProductOffer.insertMany(offers.map((o) => ({ ...o, productId: product._id })))
    }
    res.status(201).json(product)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// PUT /api/products/:id [admin]
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { offers, ...productData } = req.body
    const product = await Product.findByIdAndUpdate(req.params.id, productData, { new: true })
    if (!product) return res.status(404).json({ message: 'Not found' })
    if (offers) {
      await ProductOffer.deleteMany({ productId: req.params.id })
      if (offers.length) await ProductOffer.insertMany(offers.map((o) => ({ ...o, productId: product._id })))
    }
    res.json(product)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// DELETE /api/products/:id [admin]
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    await ProductOffer.deleteMany({ productId: req.params.id })
    res.json({ message: 'Deleted' })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports = router
