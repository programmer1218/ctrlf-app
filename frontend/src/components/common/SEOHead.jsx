import { Helmet } from 'react-helmet-async'

export default function SEOHead({
  title,
  description,
  image,
  canonical,
  type = 'website',
}) {
  const siteTitle = 'Ctrl+F'
  const fullTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} — Compare Prices Across Amazon, Flipkart & Snapdeal`
  const desc =
    description ||
    'Find the best deals and compare prices across Amazon, Flipkart, and Snapdeal. Save money on electronics, fashion, home, and more.'
  const url = canonical || (typeof window !== 'undefined' ? window.location.href : '')

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {image && <meta property="og:image" content={image} />}
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteTitle} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {image && <meta name="twitter:image" content={image} />}
    </Helmet>
  )
}
