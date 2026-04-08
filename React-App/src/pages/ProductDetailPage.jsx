import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useProduct } from '../hooks/useProducts'
import { useCart } from '../contexts/CartContext'
import { formatPrice, formatRating } from '../utils/helpers'
import Button from '../components/Button'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { product, loading } = useProduct(id)
  const { addToCart } = useCart()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product not found</h1>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{product.title} – Digital Marketplace</title>
        <meta name="description" content={product.description} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org/',
            '@type': 'Product',
            name: product.title,
            description: product.description,
            image: product.image,
            offers: {
              '@type': 'Offer',
              price: product.price,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.reviews,
            },
          })}
        </script>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 text-sm font-medium mb-6"
        >
          ← Back
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div>
            <div className="card">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-96 object-cover"
              />
            </div>
            {product.demoUrl && (
              <button
                onClick={() => window.open(product.demoUrl, '_blank')}
                className="w-full mt-4 btn-secondary"
              >
                Open Live Demo
              </button>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {product.title}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {formatRating(product.rating)} ({product.reviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Author */}
            <div className="pb-6 border-b dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">by</p>
              <button 
                onClick={() => navigate(`/author/${product.authorId}`)}
                className="text-lg font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {product.author}
              </button>
            </div>

            {/* Price and License */}
            <div className="pb-6 border-b dark:border-gray-700">
              <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {formatPrice(product.price)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                License: <span className="font-medium">{product.license}</span>
              </p>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h2>
              <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant={product.isFree ? 'success' : 'primary'}
                size="lg"
                className="flex-1"
                onClick={() => addToCart(product)}
              >
                {product.isFree ? 'Download' : 'Add to Cart'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
