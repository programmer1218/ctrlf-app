const cron = require('node-cron')
const { Product, ProductOffer } = require('../models')

/**
 * Daily price refresh — runs at 3 AM IST every day.
 * In production, this calls Amazon PA-API, Flipkart API, etc.
 * For now it updates the lastRefreshed timestamp as a placeholder.
 */
const refreshPrices = async () => {
  console.log('🔄 [CRON] Starting daily price refresh...')
  try {
    const result = await ProductOffer.updateMany({}, { $set: { lastRefreshed: new Date() } })
    console.log(`✅ [CRON] Refreshed ${result.modifiedCount} offers`)
    // TODO: Integrate Amazon PA-API 5.0 via amazonPA.service.js
    // TODO: Integrate Flipkart Affiliate API
    // TODO: Integrate Snapdeal Affiliate API
  } catch (err) {
    console.error('❌ [CRON] Price refresh failed:', err.message)
  }
}

// Run daily at 03:00 IST (21:30 UTC previous day)
cron.schedule('30 21 * * *', refreshPrices, { timezone: 'UTC' })

// Export for manual trigger from admin
module.exports = { runNow: refreshPrices }
