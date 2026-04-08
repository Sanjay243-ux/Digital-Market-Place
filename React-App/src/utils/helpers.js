// Mock search function
export function searchProducts(products, query) {
  if (!query) return products
  const lower = query.toLowerCase()
  return products.filter(p =>
    p.title.toLowerCase().includes(lower) ||
    p.description.toLowerCase().includes(lower) ||
    p.tags.some(t => t.toLowerCase().includes(lower))
  )
}

// Filter and sort products
export function filterAndSortProducts(products, filters) {
  let result = [...products]

  // Filter by category
  if (filters.category && filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category)
  }

  // Filter by price range
  if (filters.priceMin !== undefined) {
    result = result.filter(p => p.isFree ? 0 >= filters.priceMin : p.price >= filters.priceMin)
  }
  if (filters.priceMax !== undefined) {
    result = result.filter(p => p.isFree ? 0 <= filters.priceMax : p.price <= filters.priceMax)
  }

  // Filter by free/paid
  if (filters.type === 'free') {
    result = result.filter(p => p.isFree)
  } else if (filters.type === 'paid') {
    result = result.filter(p => !p.isFree)
  }

  // Sort
  if (filters.sort === 'price_asc') {
    result.sort((a, b) => (a.isFree ? 0 : a.price) - (b.isFree ? 0 : b.price))
  } else if (filters.sort === 'price_desc') {
    result.sort((a, b) => (b.isFree ? 0 : b.price) - (a.isFree ? 0 : a.price))
  } else if (filters.sort === 'rating') {
    result.sort((a, b) => b.rating - a.rating)
  } else if (filters.sort === 'newest') {
    result.sort((a, b) => b.id - a.id)
  }

  return result
}

// Validation utilities
export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePassword(password) {
  return password.length >= 6
}

export function formatPrice(price) {
  return price === 0 ? 'Free' : `$${price.toFixed(2)}`
}

export function formatRating(rating) {
  return rating.toFixed(1)
}
