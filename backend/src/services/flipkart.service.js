/**
 * Flipkart Affiliate API Service
 * Docs: https://affiliate.flipkart.com/
 *
 * Build affiliate URL: append fktrp_id to product URL
 */
const FLIPKART_ID = process.env.FLIPKART_AFFILIATE_ID || ''
const FLIPKART_TOKEN = process.env.FLIPKART_AFFILIATE_TOKEN || ''

const buildFlipkartAffiliateUrl = (productUrl) => {
  const url = new URL(productUrl)
  url.searchParams.set('affid', FLIPKART_ID)
  return url.toString()
}

const searchFlipkartProducts = async (query) => {
  // Flipkart Affiliate API — requires approval
  // GET https://affiliate-api.flipkart.net/affiliate/1.0/search.json?query=...&resultCount=10
  // Headers: Fk-Affiliate-Id, Fk-Affiliate-Token
  console.log(`[Flipkart API] Searching: ${query}`)
  return []
}

module.exports = { buildFlipkartAffiliateUrl, searchFlipkartProducts }


/**
 * Snapdeal Affiliate Service
 * Snapdeal uses CJ Affiliate / direct affiliate links
 * Affiliate URL format: https://www.snapdeal.com/product/...?utm_source=aff_prog&...
 */
const SNAPDEAL_ID = process.env.SNAPDEAL_AFFILIATE_ID || ''

const buildSnapdealAffiliateUrl = (productUrl) =>
  `${productUrl}${productUrl.includes('?') ? '&' : '?'}utm_source=aff_prog&utm_medium=affiliate&utm_campaign=${SNAPDEAL_ID}`

module.exports.buildSnapdealAffiliateUrl = buildSnapdealAffiliateUrl
