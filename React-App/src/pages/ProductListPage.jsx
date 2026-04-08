import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'
import { searchProducts, filterAndSortProducts } from '../utils/helpers'

const CATEGORIES = ['all', 'portfolio', 'ecommerce', 'dashboard', 'landing']

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { products } = useProducts()

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || 'all',
    priceMin: 0,
    priceMax: 500,
    sort: searchParams.get('sort') || 'newest',
  })

  const filtered = useMemo(() => {
    let results = searchProducts(products, filters.search)
    return filterAndSortProducts(results, filters)
  }, [products, filters])

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    const params = new URLSearchParams({
      category: newFilters.category || 'all',
      search: newFilters.search || '',
      type: newFilters.type || 'all',
      sort: newFilters.sort || 'newest',
    })
    setSearchParams(params)
  }

  return (
    <>
      <Helmet>
        <title>Browse Templates – Digital Marketplace</title>
        <meta name="description" content="Browse and search premium and free website templates, portfolios, and digital products." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Templates</h1>
          <p className="text-gray-600 dark:text-gray-400">{filtered.length} templates found</p>
        </div>

        <div className="lg:flex gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 mb-8 lg:mb-0">
            <div className="space-y-6 sticky top-20">
              {/* Search */}
              <div>
                <label htmlFor="search" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Search
                </label>
                <input
                  id="search"
                  type="search"
                  placeholder="Search templates..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  className="input-field"
                />
              </div>

              {/* Categories */}
              <fieldset>
                <legend className="text-sm font-medium text-gray-900 dark:text-white mb-3">Category</legend>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <label key={cat} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={filters.category === cat}
                        onChange={() => handleFilterChange({ category: cat })}
                        className="w-4 h-4 rounded accent-indigo-600"
                      />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 capitalize">{cat}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Type */}
              <fieldset>
                <legend className="text-sm font-medium text-gray-900 dark:text-white mb-3">Type</legend>
                <div className="space-y-2">
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'free', label: 'Free' },
                    { value: 'paid', label: 'Paid' },
                  ].map(opt => (
                    <label key={opt.value} className="flex items-center">
                      <input
                        type="radio"
                        name="type"
                        value={opt.value}
                        checked={filters.type === opt.value}
                        onChange={() => handleFilterChange({ type: opt.value })}
                        className="w-4 h-4 rounded accent-indigo-600"
                      />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-3">Price Range</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={filters.priceMin}
                      onChange={(e) => handleFilterChange({ priceMin: parseInt(e.target.value) })}
                      className="input-field text-sm w-20"
                      placeholder="Min"
                    />
                    <span className="text-gray-500">—</span>
                    <input
                      type="number"
                      value={filters.priceMax}
                      onChange={(e) => handleFilterChange({ priceMax: parseInt(e.target.value) })}
                      className="input-field text-sm w-20"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <label htmlFor="sort" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={filters.sort}
                  onChange={(e) => handleFilterChange({ sort: e.target.value })}
                  className="input-field"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400 text-lg">No templates found. Try adjusting your filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  )
}
