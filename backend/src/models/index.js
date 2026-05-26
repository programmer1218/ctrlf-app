const mongoose = require('mongoose')
const { Schema } = mongoose

// ── User ──────────────────────────────────────────────────────────
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true })

// ── AdminUser ─────────────────────────────────────────────────────
const adminUserSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'superadmin'], default: 'admin' },
}, { timestamps: true })

// ── Category ──────────────────────────────────────────────────────
const categorySchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  iconUrl: String,
  productCount: { type: Number, default: 0 },
}, { timestamps: true })

// ── Product ───────────────────────────────────────────────────────
const productSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
  imageUrl: String,
  tags: [String],
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
  avgRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  isTrending: { type: Boolean, default: false },
}, { timestamps: true })

// Full-text search index
productSchema.index({ title: 'text', description: 'text', tags: 'text' })
productSchema.index({ slug: 1 })
productSchema.index({ categoryId: 1 })
productSchema.index({ isTrending: 1 })

// ── ProductOffer ──────────────────────────────────────────────────
const productOfferSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  platform: { type: String, enum: ['amazon', 'flipkart', 'snapdeal'], required: true },
  price: { type: Number, required: true },
  originalPrice: Number,
  discountPercent: Number,
  affiliateUrl: { type: String, required: true },
  deliveryInfo: String,
  rating: Number,
  lastRefreshed: { type: Date, default: Date.now },
}, { timestamps: true })

productOfferSchema.index({ productId: 1 })
productOfferSchema.index({ platform: 1 })

// ── Click ─────────────────────────────────────────────────────────
const clickSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product' },
  offerId:   { type: Schema.Types.ObjectId, ref: 'ProductOffer' },
  userId:    { type: Schema.Types.ObjectId, ref: 'User' },
  platform:  String,
  affiliateUrl: String,
  ipAddress: String,
  userAgent: String,
  clickedAt: { type: Date, default: Date.now },
})

clickSchema.index({ clickedAt: -1 })
clickSchema.index({ productId: 1 })
clickSchema.index({ platform: 1 })

// ── Wishlist ──────────────────────────────────────────────────────
const wishlistSchema = new Schema({
  userId:    { type: Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  addedAt:   { type: Date, default: Date.now },
})

wishlistSchema.index({ userId: 1, productId: 1 }, { unique: true })

// ── AffiliateSource ───────────────────────────────────────────────
const affiliateSourceSchema = new Schema({
  platform: { type: String, enum: ['amazon', 'flipkart', 'snapdeal'], unique: true },
  apiKey: String,
  secretKey: String,
  trackingId: String,
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

// ── BlogPost ──────────────────────────────────────────────────────
const blogPostSchema = new Schema({
  title: { type: String, required: true },
  slug:  { type: String, required: true, unique: true },
  content: String,
  excerpt: String,
  coverImage: String,
  authorId: { type: Schema.Types.ObjectId, ref: 'AdminUser' },
  tags: [String],
  published: { type: Boolean, default: false },
  publishedAt: Date,
}, { timestamps: true })

blogPostSchema.index({ slug: 1 })
blogPostSchema.index({ published: 1, publishedAt: -1 })

module.exports = {
  User: mongoose.model('User', userSchema),
  AdminUser: mongoose.model('AdminUser', adminUserSchema),
  Category: mongoose.model('Category', categorySchema),
  Product: mongoose.model('Product', productSchema),
  ProductOffer: mongoose.model('ProductOffer', productOfferSchema),
  Click: mongoose.model('Click', clickSchema),
  Wishlist: mongoose.model('Wishlist', wishlistSchema),
  AffiliateSource: mongoose.model('AffiliateSource', affiliateSourceSchema),
  BlogPost: mongoose.model('BlogPost', blogPostSchema),
}
