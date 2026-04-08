import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { formatPrice, formatRating } from '../utils/helpers'

export default function ProductCard({ product, onClick }) {
  const { addToCart } = useCart()

  const handleAddCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  const handlePreview = (e) => {
    e.preventDefault()
    if (product.demoUrl) {
      window.open(product.demoUrl, '_blank')
    }
  }

  return (
    <Link to={`/product/${product.id}`} onClick={onClick}>
      <div className="card hover:shadow-lg transition-shadow overflow-hidden group">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800 h-48">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.isFree && (
            <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Free
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2">
            {product.title}
          </h3>

          {/* Author */}
          <p className="text-xs text-gray-600 dark:text-gray-400">
            by <Link to={`/author/${product.authorId}`} className="font-medium hover:text-indigo-600 dark:hover:text-indigo-400">
              {product.author}
            </Link>
          </p>

          {/* Rating */}
          <div className="flex items-center space-x-1">
            <div className="flex items-center" aria-label={`${formatRating(product.rating)} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400">({product.reviews})</span>
          </div>

          {/* Price / Tags */}
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg text-gray-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.tags[0] && (
              <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-xs px-2 py-1 rounded-full">
                {product.tags[0]}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-2">
            {product.demoUrl && (
              <button
                onClick={handlePreview}
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm font-medium"
              >
                Preview
              </button>
            )}
            <button
              onClick={handleAddCart}
              className={`flex-1 px-3 py-2 rounded hover:opacity-90 transition text-sm font-medium ${
                product.isFree
                  ? 'bg-green-500 text-white'
                  : 'bg-indigo-600 text-white'
              }`}
            >
              {product.isFree ? 'Download' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
