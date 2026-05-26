// ═══════════════════════════════════════════════════
//  CATEGORY ROUTES  — /api/categories
// ═══════════════════════════════════════════════════
const express = require('express')
const { Category, Product, ProductOffer, Click, Wishlist, BlogPost } = require('../models')
const { auth, adminAuth } = require('../middleware/auth.middleware')

const categoryRouter = express.Router()

categoryRouter.get('/', async (req, res) => {
  try { res.json(await Category.find().lean()) }
  catch (err) { res.status(500).json({ message: err.message }) }
})

categoryRouter.get('/:slug/products', async (req, res) => {
  try {
    const cat = await Category.findOne({ slug: req.params.slug })
    if (!cat) return res.status(404).json({ message: 'Category not found' })
    const products = await Product.find({ categoryId: cat._id }).lean()
    const ids = products.map((p) => p._id)
    const offers = await ProductOffer.find({ productId: { $in: ids } }).lean()
    res.json(products.map((p) => ({ ...p, offers: offers.filter((o) => o.productId.toString() === p._id.toString()) })))
  } catch (err) { res.status(500).json({ message: err.message }) }
})

categoryRouter.post('/', adminAuth, async (req, res) => {
  try { res.status(201).json(await Category.create(req.body)) }
  catch (err) { res.status(500).json({ message: err.message }) }
})

categoryRouter.delete('/:id', adminAuth, async (req, res) => {
  try { await Category.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }) }
  catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports.categoryRouter = categoryRouter

// ═══════════════════════════════════════════════════
//  AFFILIATE ROUTES  — /api/affiliate
// ═══════════════════════════════════════════════════
const affiliateRouter = express.Router()

// Track click and redirect
affiliateRouter.get('/redirect/:offerId', async (req, res) => {
  try {
    const offer = await ProductOffer.findById(req.params.offerId)
    if (!offer) return res.status(404).json({ message: 'Offer not found' })

    // Log click
    await Click.create({
      productId: offer.productId,
      offerId: offer._id,
      platform: offer.platform,
      affiliateUrl: offer.affiliateUrl,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    })

    res.redirect(302, offer.affiliateUrl)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

// Admin: get click analytics
affiliateRouter.get('/clicks', adminAuth, async (req, res) => {
  try {
    const byPlatform = await Click.aggregate([
      { $group: { _id: '$platform', clicks: { $sum: 1 } } },
      { $sort: { clicks: -1 } },
    ])
    const total = byPlatform.reduce((s, p) => s + p.clicks, 0)
    const topProducts = await Click.aggregate([
      { $group: { _id: { productId: '$productId', platform: '$platform' }, clicks: { $sum: 1 } } },
      { $sort: { clicks: -1 } },
      { $limit: 10 },
      { $lookup: { from: 'products', localField: '_id.productId', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      { $project: { title: '$product.title', platform: '$_id.platform', clicks: 1 } },
    ])
    res.json({
      byPlatform: byPlatform.map((p) => ({ platform: p._id, clicks: p.clicks, percent: total ? Math.round((p.clicks / total) * 100) : 0 })),
      topProducts: topProducts.map((p) => ({ title: p.title, platform: p.platform, clicks: p.clicks })),
    })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports.affiliateRouter = affiliateRouter

// ═══════════════════════════════════════════════════
//  WISHLIST ROUTES  — /api/wishlist
// ═══════════════════════════════════════════════════
const wishlistRouter = express.Router()

wishlistRouter.get('/', auth, async (req, res) => {
  try {
    const items = await Wishlist.find({ userId: req.user._id }).populate('productId').lean()
    res.json(items.map((i) => ({ ...i, product: i.productId })))
  } catch (err) { res.status(500).json({ message: err.message }) }
})

wishlistRouter.post('/:productId', auth, async (req, res) => {
  try {
    const item = await Wishlist.create({ userId: req.user._id, productId: req.params.productId })
    res.status(201).json(item)
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Already in wishlist' })
    res.status(500).json({ message: err.message })
  }
})

wishlistRouter.delete('/:productId', auth, async (req, res) => {
  try {
    await Wishlist.findOneAndDelete({ userId: req.user._id, productId: req.params.productId })
    res.json({ message: 'Removed' })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports.wishlistRouter = wishlistRouter

// ═══════════════════════════════════════════════════
//  BLOG ROUTES  — /api/blog
// ═══════════════════════════════════════════════════
const blogRouter = express.Router()

blogRouter.get('/', async (req, res) => {
  try {
    const { page = 1, tag } = req.query
    let query = { published: true }
    if (tag) query.tags = tag
    const posts = await BlogPost.find(query).sort({ publishedAt: -1 }).skip((page - 1) * 10).limit(10).lean()
    res.json(posts)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

blogRouter.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true }).lean()
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json(post)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

blogRouter.post('/', adminAuth, async (req, res) => {
  try {
    const post = await BlogPost.create({ ...req.body, authorId: req.admin._id, publishedAt: req.body.published ? new Date() : undefined })
    res.status(201).json(post)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

blogRouter.put('/:id', adminAuth, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!post) return res.status(404).json({ message: 'Not found' })
    res.json(post)
  } catch (err) { res.status(500).json({ message: err.message }) }
})

blogRouter.delete('/:id', adminAuth, async (req, res) => {
  try { await BlogPost.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }) }
  catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports.blogRouter = blogRouter

// ═══════════════════════════════════════════════════
//  ADMIN ROUTES  — /api/admin
// ═══════════════════════════════════════════════════
const adminRouter = express.Router()

adminRouter.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const [totalClicks, totalProducts, byPlatform] = await Promise.all([
      Click.countDocuments(),
      require('../models').Product.countDocuments(),
      Click.aggregate([{ $group: { _id: '$platform', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    ])
    const topPlatform = byPlatform[0]?._id || 'amazon'
    res.json({ totalClicks, totalProducts, topPlatform, totalRevenue: Math.round(totalClicks * 7.97) })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

adminRouter.get('/clicks', adminAuth, async (req, res) => {
  // Same as affiliate/clicks
  res.redirect('/api/affiliate/clicks')
})

adminRouter.post('/refresh-prices', adminAuth, async (req, res) => {
  try {
    require('../services/cron.service').runNow()
    res.json({ message: 'Price refresh triggered' })
  } catch (err) { res.status(500).json({ message: err.message }) }
})

module.exports.adminRouter = adminRouter
