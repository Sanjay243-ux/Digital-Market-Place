# Component API Reference

Complete documentation of all reusable components, their props, and usage examples.

## Layout Components

### MainLayout
Wraps all pages with Navbar and Footer

**Props:**
```typescript
interface MainLayoutProps {
  children: React.ReactNode
}
```

**Usage:**
```jsx
<MainLayout>
  <HomePage />
</MainLayout>
```

---

## Navigation Components

### Navbar
Responsive navigation bar with user menu and cart.

**Features:**
- Mobile hamburger menu
- Dark mode toggle
- Cart counter badge
- User authentication menu
- Shopping cart link

**Location:** `src/components/Navbar.jsx`

**Hooks Used:**
- `useAuth()` – Get user and logout function
- `useTheme()` – Toggle dark mode
- `useCart()` – Get cart item count

**Usage:**
```jsx
<Navbar /> // Uses Navbar automatically in MainLayout
```

### Footer
Footer with links and social media.

**Features:**
- Four-column link layout
- Social media links
- Copyright notice
- Responsive grid

**Location:** `src/components/Footer.jsx`

**Usage:**
```jsx
<Footer /> // Uses Footer automatically in MainLayout
```

---

## Product Components

### ProductCard
Card component displaying product information.

**Props:**
```typescript
interface ProductCardProps {
  product: {
    id: number
    title: string
    description: string
    image: string
    price: number
    isFree: boolean
    author: string
    authorId: number
    rating: number
    reviews: number
    category: string
    tags: string[]
    license: string
    demoUrl: string
  }
  onClick?: (product) => void
}
```

**Features:**
- Product image with hover zoom
- "Free" badge for free items
- Star rating display
- Author link
- Tags/category badge
- Preview and action buttons
- Fully accessible

**Location:** `src/components/ProductCard.jsx`

**Usage:**
```jsx
<ProductCard 
  product={productData}
  onClick={() => navigate(`/product/${productData.id}`)}
/>
```

---

## Form Components

### InputField
Accessible form input with labels and error handling.

**Props:**
```typescript
interface InputFieldProps {
  label?: string
  type?: string // 'text' | 'email' | 'password' | 'number' | 'search'
  name: string
  value: string | number
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
  placeholder?: string
  disabled?: boolean
  // ... standard HTML input attributes
}
```

**Accessibility:**
- Associated `<label>` with `htmlFor`
- `aria-required` attribute
- `aria-invalid` when error exists
- `aria-describedby` links to error text
- Focus ring on focus

**Location:** `src/components/InputField.jsx`

**Usage:**
```jsx
<InputField
  label="Email Address"
  type="email"
  name="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  required
/>
```

### Button
Accessible button with multiple variants.

**Props:**
```typescript
interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  // ... standard HTML button attributes
}
```

**Variants:**
- `primary` – Indigo button (main CTA)
- `secondary` – Gray button (secondary action)
- `danger` – Red button (destructive action)
- `success` – Green button (positive action)

**Location:** `src/components/Button.jsx`

**Usage:**
```jsx
<Button variant="primary" size="lg" onClick={handleSubmit}>
  Buy Now
</Button>

<Button variant="danger" disabled={loading}>
  Delete Product
</Button>
```

---

## UI Components

### Modal
Accessible dialog modal with focus management.

**Props:**
```typescript
interface ModalProps {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}
```

**Accessibility:**
- `role="dialog"` and `aria-modal="true"`
- Focus trapping (keyboard within modal)
- Escape key to close
- Body scroll lock when open
- `aria-labelledby` points to title

**Location:** `src/components/Modal.jsx`

**Usage:**
```jsx
const [isModalOpen, setIsModalOpen] = useState(false)

<Modal 
  isOpen={isModalOpen}
  title="Confirm Purchase"
  onClose={() => setIsModalOpen(false)}
>
  <p>Are you sure you want to buy this template?</p>
  <Button onClick={handleConfirm}>Confirm</Button>
</Modal>
```

### HeroBanner
Large banner with background, title, and CTA.

**Props:**
```typescript
interface HeroBannerProps {
  title: string
  subtitle?: string
  cta?: string
  onCtaClick?: () => void
}
```

**Features:**
- Gradient background
- Large responsive text
- CTA button

**Location:** `src/components/HeroBanner.jsx`

**Usage:**
```jsx
<HeroBanner
  title="Find Your Perfect Template"
  subtitle="Browse thousands of amazing designs"
  cta="Start Browsing"
  onCtaClick={() => navigate('/products')}
/>
```

---

## Page Components

### HomePage
Landing page with featured products and hero.

**Route:** `/`  
**File:** `src/pages/HomePage.jsx`

**Features:**
- Hero banner
- Search bar
- Category cards
- Featured products grid
- Free products showcase
- CTA sections

### ProductListPage
Filterable product grid with search and sorting.

**Route:** `/products`  
**File:** `src/pages/ProductListPage.jsx`

**Features:**
- Search by title/description/tags
- Category filter
- Price range filter
- Free/Paid toggle
- Sort (Newest, Rating, Price)
- Responsive grid layout
- Pagination ready

### ProductDetailPage
Detailed product view with images, description, and purchase options.

**Route:** `/product/:id`  
**File:** `src/pages/ProductDetailPage.jsx`

**Features:**
- Product image
- Title, author, rating
- Description
- License information
- Tags
- Demo link
- Add to cart/Download button
- JSON-LD structured data

### CartPage
Shopping cart with item management.

**Route:** `/cart`  
**File:** `src/pages/CartPage.jsx`

**Features:**
- Item list with images
- Quantity management
- Remove item button
- Subtotal calculation
- Checkout button
- Empty cart state

### CheckoutPage
Checkout form with billing and payment.

**Route:** `/checkout`  
**File:** `src/pages/CheckoutPage.jsx`

**Features:**
- Billing information form
- Payment method stub
- Order summary sidebar
- Tax calculation
- Final total display

### UploadPage
Product submission form for sellers.

**Route:** `/submit`  
**File:** `src/pages/UploadPage.jsx`

**Features:**
- Product details form
- Category selection
- License selection
- Pricing options
- File upload stub
- Tags input
- Demo URL field

### Auth Pages

#### LoginPage
User login form.

**Route:** `/account/login`  
**File:** `src/pages/auth/LoginPage.jsx`

**Fields:**
- Email (required, validated)
- Password (required, min 6 chars)
- "Forgot password?" link
- "Sign up" link

#### SignupPage
User registration form.

**Route:** `/account/signup`  
**File:** `src/pages/auth/SignupPage.jsx`

**Fields:**
- Full Name (required)
- Email (required, validated)
- Password (required, min 6 chars)
- Confirm Password (required, must match)

#### ForgotPage
Password reset request form.

**Route:** `/account/forgot`  
**File:** `src/pages/auth/ForgotPage.jsx`

**Fields:**
- Email (required, validated)
- Success message on submit

### AdminDashboard
Mock admin dashboard with stats and management sections.

**Route:** `/admin/*`  
**File:** `src/pages/admin/AdminDashboard.jsx`

**Sections:**
- Stats cards (Sales, Products, Users, Transactions)
- Product Management
- User Management
- Sales Reports
- Settings

---

## Context Providers & Hooks

### AuthContext & useAuth()
Manages user authentication state.

**Type:**
```typescript
interface AuthContextType {
  user: {
    id: number
    email: string
    name: string
  } | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}
```

**Usage:**
```jsx
const { user, loading, login, logout } = useAuth()

{user ? (
  <span>{user.name}</span>
  <button onClick={logout}>Logout</button>
) : (
  <Link to="/account/login">Login</Link>
)}
```

### ThemeContext & useTheme()
Manages dark/light mode toggle.

**Type:**
```typescript
interface ThemeContextType {
  isDark: boolean
  toggleTheme: () => void
}
```

**Usage:**
```jsx
const { isDark, toggleTheme } = useTheme()

<button onClick={toggleTheme}>
  {isDark ? '☀️' : '🌙'}
</button>
```

### CartContext & useCart()
Manages shopping cart state and operations.

**Type:**
```typescript
interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  total: number
}
```

**Usage:**
```jsx
const { items, addToCart, removeFromCart, total } = useCart()

<button onClick={() => addToCart(product)}>
  Add to Cart
</button>

items.map(item => (
  <div key={item.id}>
    {item.title} - ${item.price}
    <button onClick={() => removeFromCart(item.id)}>Remove</button>
  </div>
))
```

---

## Custom Hooks

### useProducts()
Fetch all products with mock data.

**Returns:**
```typescript
{
  products: Product[]
  loading: boolean
}
```

**Usage:**
```jsx
const { products, loading } = useProducts()

if (loading) return <Spinner />
return products.map(p => <ProductCard key={p.id} product={p} />)
```

### useProduct(id)
Fetch single product by ID.

**Parameters:**
- `id` – Product ID (string or number)

**Returns:**
```typescript
{
  product: Product | null
  loading: boolean
}
```

**Usage:**
```jsx
const { id } = useParams()
const { product, loading } = useProduct(id)
```

### useAuthor(id)
Fetch author profile and their products.

**Parameters:**
- `id` – Author ID

**Returns:**
```typescript
{
  author: Author | null
  products: Product[]
  loading: boolean
}
```

**Usage:**
```jsx
const { author, products } = useAuthor(authorId)
```

---

## Utility Functions

### searchProducts(products, query)
Filter products by search query.

```jsx
import { searchProducts } from '../utils/helpers'

const results = searchProducts(products, 'React')
```

### filterAndSortProducts(products, filters)
Advanced filtering and sorting.

```jsx
const filtered = filterAndSortProducts(products, {
  category: 'portfolio',
  priceMin: 0,
  priceMax: 100,
  type: 'paid', // 'free' | 'paid' | 'all'
  sort: 'rating' // 'newest' | 'price_asc' | 'price_desc' | 'rating'
})
```

### Validation Utilities

```jsx
import { validateEmail, validatePassword, formatPrice } from '../utils/helpers'

validateEmail('user@example.com') // true
validatePassword('password123') // true
formatPrice(49.99) // "$49.99"
formatPrice(0) // "Free"
formatRating(4.5) // "4.5"
```

---

## Styling & Tailwind Classes

### Global Custom Classes

```css
/* Button variants */
.btn-primary    /* bg-indigo-600, hover:bg-indigo-700 */
.btn-secondary  /* bg-gray-200, hover:bg-gray-300 */

/* Card component */
.card           /* bg-white dark:bg-gray-900, shadow-md, rounded-lg */

/* Form input */
.input-field    /* px-4 py-2, border, focus:ring-indigo-500 */
```

### Responsive Utilities

```jsx
/* Grid that responds to screen size */
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

/* Text sizing */
<h1 className="text-2xl md:text-4xl lg:text-5xl">

/* Padding that adjusts */
<div className="p-4 md:p-8 lg:p-12">

/* Hidden on small screens */
<div className="hidden md:flex">
```

### Dark Mode

```jsx
/* Automatically applies dark styling */
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
```

---

## Common Patterns

### Conditional Rendering

```jsx
// Show different content based on auth
{user ? (
  <div>Welcome, {user.name}</div>
) : (
  <Link to="/account/login">Login</Link>
)}

// Show loading state
{loading ? <Spinner /> : <Content />}

// Show empty state
{items.length > 0 ? (
  <div>{items.map(...)}</div>
) : (
  <div>No items found</div>
)}
```

### Form Handling

```jsx
const [formData, setFormData] = useState({ email: '', password: '' })
const [errors, setErrors] = useState({})

const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
  setErrors(prev => ({ ...prev, [name]: '' })) // Clear error on change
}

const handleSubmit = async (e) => {
  e.preventDefault()
  const newErrors = {}
  
  if (!validateEmail(formData.email)) {
    newErrors.email = 'Invalid email'
  }
  
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors)
    return
  }
  
  // Submit form
  await login(formData.email, formData.password)
}
```

### List Rendering

```jsx
{items.map(item => (
  <div key={item.id} className="card p-4">
    <h3>{item.title}</h3>
    <button onClick={() => handleSelect(item)}>Select</button>
  </div>
))}
```

---

## Error Handling

### Try-Catch Pattern

```jsx
const handleSubmit = async () => {
  try {
    await login(email, password)
  } catch (err) {
    setErrors({ submit: 'Login failed. Please try again.' })
  }
}
```

### Inline Validation

```jsx
{errors.email && (
  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
)}
```

---

## Accessibility Patterns

### Screen Reader Only Text

```jsx
// Hide from sighted users, visible to screen readers
<span className="sr-only">4.5 out of 5 stars</span>
```

### Keyboard Focus Management

```jsx
// Focus trap in modal (automatic in Modal component)
// Focus return to trigger element after close (automatic)

// Manual focus management
const buttonRef = useRef()
<button ref={buttonRef} onClick={() => buttonRef.current.focus()}>
```

### Semantic HTML for Landmarks

```jsx
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
    </ul>
  </nav>
</header>

<main>
  {/* Page content */}
</main>

<footer>
  {/* Footer content */}
</footer>
```

---

**Component API Reference** | Last Updated: 2026-04-08  
For more details, refer to individual component files in `src/components/` and `src/pages/`
