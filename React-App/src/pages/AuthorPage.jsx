import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useAuthor } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'

export default function AuthorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { author, products, loading } = useAuthor(id)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!author) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Author not found</h1>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{author.name} – Digital Marketplace</title>
        <meta name="description" content={`Explore products by ${author.name}`} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Author Profile */}
        <div className="card p-8 mb-12 text-center">
          <div className="w-24 h-24 bg-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{author.name}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{author.bio}</p>
          <Button variant="primary">Follow</Button>
        </div>

        {/* Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Products ({products.length})
          </h2>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">No products found.</p>
          )}
        </div>
      </div>
    </>
  )
}
