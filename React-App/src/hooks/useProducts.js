import { useState, useEffect } from 'react'

// Mock data - replace with real API calls
const mockProducts = [
  {
    id: 1,
    title: 'Modern Portfolio Website',
    description: 'Beautiful and responsive portfolio template',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop',
    price: 49,
    isFree: false,
    author: 'John Doe',
    authorId: 1,
    rating: 4.5,
    reviews: 128,
    category: 'portfolio',
    tags: ['React', 'Tailwind', 'Responsive'],
    license: 'MIT',
    demoUrl: 'https://example.com/demo1',
  },
  {
    id: 2,
    title: 'E-commerce Site Template',
    description: 'Complete e-commerce solution with cart and checkout',
    image: 'https://images.unsplash.com/photo-1516534775068-bb57314e287e?w=500&h=400&fit=crop',
    price: 0,
    isFree: true,
    author: 'Jane Smith',
    authorId: 2,
    rating: 4.8,
    reviews: 256,
    category: 'ecommerce',
    tags: ['React', 'Node.js', 'MongoDB'],
    license: 'MIT',
    demoUrl: 'https://example.com/demo2',
  },
  {
    id: 3,
    title: 'Admin Dashboard',
    description: 'Professional admin dashboard with charts and analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop',
    price: 79,
    isFree: false,
    author: 'Mike Johnson',
    authorId: 3,
    rating: 4.6,
    reviews: 89,
    category: 'dashboard',
    tags: ['React', 'Chart.js', 'Admin'],
    license: 'Commercial',
    demoUrl: 'https://example.com/demo3',
  },
  {
    id: 4,
    title: 'Landing Page Builder',
    description: 'Drag-and-drop landing page creator',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=500&h=400&fit=crop',
    price: 0,
    isFree: true,
    author: 'Sarah Williams',
    authorId: 4,
    rating: 4.7,
    reviews: 342,
    category: 'landing',
    tags: ['React', 'Drag-Drop', 'Builder'],
    license: 'GPL',
    demoUrl: 'https://example.com/demo4',
  },
]

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 500)
  }, [])

  return { products, loading }
}

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      const found = mockProducts.find(p => p.id === parseInt(id))
      setProduct(found || null)
      setLoading(false)
    }, 300)
  }, [id])

  return { product, loading }
}

export function useAuthor(id) {
  const [author, setAuthor] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      const authorProducts = mockProducts.filter(p => p.authorId === parseInt(id))
      const authorData = authorProducts.length > 0
        ? { id, name: authorProducts[0].author, bio: 'Creative designer and developer' }
        : null
      setAuthor(authorData)
      setProducts(authorProducts)
      setLoading(false)
    }, 300)
  }, [id])

  return { author, products, loading }
}
