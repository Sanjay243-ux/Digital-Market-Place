import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import HeroBanner from '../components/HeroBanner'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'
import { searchProducts, filterAndSortProducts } from '../utils/helpers'

export default function HomePage() {
  const navigate = useNavigate()
  const { products } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')

  const featured = useMemo(() => {
    const results = searchProducts(products, searchQuery)
    return filterAndSortProducts(results, { sort: 'rating' }).slice(0, 4)
  }, [products, searchQuery])

  const free = useMemo(() => {
    return filterAndSortProducts(products, { type: 'free' }).slice(0, 3)
  }, [products])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
  }

  return (
    <>
      <Helmet>
        <title>Digital Marketplace – Premium & Free Website Templates</title>
        <meta name="description" content="Discover and sell amazing digital products, templates, and portfolios. Browse free and premium items from top creators." />
        <meta property="og:title" content="Digital Marketplace – Premium & Free Website Templates" />
        <meta property="og:description" content="Discover and sell amazing digital products, templates, and portfolios." />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Section */}
      <HeroBanner
        title="Get the Perfect Template"
        subtitle="Browse high-quality premium & free website templates from talented creators"
        cta="Explore All"
        onCtaClick={() => navigate('/products')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Search Section */}
        <form onSubmit={handleSearch} className="mx-auto max-w-lg">
          <div className="flex">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              aria-label="Search for templates"
              className="input-field rounded-r-none"
            />
            <button type="submit" className="btn-primary rounded-l-none">
              Search
            </button>
          </div>
        </form>

        {/* Categories Teaser */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Portfolio', icon: '🎨' },
              { name: 'E-commerce', icon: '🛒' },
              { name: 'Dashboard', icon: '📊' },
              { name: 'Landing Page', icon: '🚀' },
            ].map((cat) => (
              <button
                key={cat.name}
                onClick={() => navigate(`/products`)}
                className="p-6 card hover:shadow-lg transition text-center"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <p className="font-semibold text-gray-900 dark:text-white">{cat.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Featured Templates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Free Items */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Free Templates</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Start your project with our collection of free, high-quality templates.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {free.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-indigo-50 dark:bg-gray-900 rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Want to sell your template?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Share your amazing creations with thousands of designers and developers.</p>
          <button
            onClick={() => navigate('/submit')}
            className="btn-primary"
          >
            Start Selling
          </button>
        </section>
      </div>
    </>
  )
}
