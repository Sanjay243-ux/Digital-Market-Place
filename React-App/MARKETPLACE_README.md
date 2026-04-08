# Digital Marketplace – React Frontend

A comprehensive, accessible, and fully responsive digital marketplace built with React, Tailwind CSS, and React Router. Browse and sell premium and free website templates, portfolios, and digital products.

## Features

✅ **Complete SPA** – Single Page Application with client-side routing (React Router v6)  
✅ **Responsive Design** – Mobile-first with Tailwind CSS breakpoints (sm, md, lg, xl, 2xl)  
✅ **Dark Mode** – Full dark mode support via Tailwind `dark:` variant  
✅ **Accessible** – WCAG 2.1 compliance with semantic HTML, ARIA labels, and keyboard navigation  
✅ **SEO-Ready** – React Helmet for meta tags, structured data (JSON-LD), and semantic markup  
✅ **Component Library** – Reusable components (ProductCard, Modal, InputField, Button, etc.)  
✅ **State Management** – Context API for Auth, Theme, and Cart functionality  
✅ **Mock Data** – Pre-populated product data for demo purposes

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── Modal.jsx
│   ├── InputField.jsx
│   ├── Button.jsx
│   └── HeroBanner.jsx
├── pages/              # Page components
│   ├── HomePage.jsx
│   ├── ProductListPage.jsx
│   ├── ProductDetailPage.jsx
│   ├── AuthorPage.jsx
│   ├── CartPage.jsx
│   ├── CheckoutPage.jsx
│   ├── UploadPage.jsx
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── ForgotPage.jsx
│   └── admin/
│       └── AdminDashboard.jsx
├── layouts/            # Layout wrappers
│   └── MainLayout.jsx
├── contexts/           # React Context providers
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── CartContext.jsx
├── hooks/              # Custom hooks
│   └── useProducts.js
├── utils/              # Utility functions
│   └── helpers.js
└── App.jsx            # Main app with routing
```

## Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePage | Hero banner, featured products, search, categories |
| `/products` | ProductListPage | Grid with advanced filtering and search |
| `/product/:id` | ProductDetailPage | Detailed product view, rating, demo embed |
| `/author/:id` | AuthorPage | Author profile and their products |
| `/cart` | CartPage | Shopping cart with item list |
| `/checkout` | CheckoutPage | Checkout form with billing/payment stubs |
| `/submit` | UploadPage | Form to submit new products (seller) |
| `/account/login` | LoginPage | Email + password login form |
| `/account/signup` | SignupPage | Registration form |
| `/account/forgot` | ForgotPage | Password reset request |
| `/admin/*` | AdminDashboard | Mock admin dashboard (restricted) |

## Key Components

### Navbar
- Responsive navigation with mobile menu toggle
- Theme switcher (dark/light mode)
- Cart icon with item counter
- User menu (Login/Logout)
- Sticky positioning

### ProductCard
- Product image with lazy loading support
- Title, author, and rating with stars
- Price or "Free" badge
- Preview and action buttons (Download/Add to Cart)
- Accessible via keyboard and screen readers

### Modals
- Reusable modal component with role="dialog"
- Focus trapping for accessibility
- Click outside to close

### Forms
- InputField component with error handling
- Validation utilities (email, password)
- ARIA-compliant with aria-required, aria-invalid, aria-describedby

### ProductFilter/Search
- Category filter (radio buttons)
- Type filter (Free/Paid)
- Price range slider
- Sort dropdown (Newest, Rating, Price)
- Search bar with autocomplete support

## Context API & State Management

### AuthContext
- User login/signup/logout
- Persists user data to localStorage
- Provides `useAuth()` hook

### ThemeContext
- Toggle dark/light mode
- Persists theme preference
- Provides `useTheme()` hook

### CartContext
- Add/remove items
- Update quantities
- Calculate totals
- Provides `useCart()` hook

## Styling & Tailwind

### Custom Classes (in index.css)
```css
.btn-primary    /* Indigo button */
.btn-secondary  /* Gray button */
.card           /* White card with shadow */
.input-field    /* Styled form input */
```

### Responsive Breakpoints
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px
- `2xl:` 1536px

### Dark Mode
All components support `dark:` utility classes:
```jsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
```

## Accessibility Features

✅ Semantic HTML (`<nav>`, `<main>`, `<header>`, `<footer>`)  
✅ ARIA landmarks and labels  
✅ Form labels with `htmlFor` and aria-required  
✅ Alt text on all images  
✅ Focus indicators (focus:ring)  
✅ Keyboard navigation support  
✅ Skip-to-content links (can be added)  
✅ Screen reader friendly  
✅ Color contrast >= 4.5:1  
✅ Modal focus management  

## SEO & Performance

### Meta Tags & Structured Data
- React Helmet for per-page titles and descriptions
- JSON-LD Product schema on detail pages
- JSON-LD ItemList schema on listing pages
- Open Graph tags for social sharing

### Code Splitting
Pages are lazy-loaded to reduce initial bundle:
```jsx
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
```

### Performance Optimizations
- Tailwind CSS purge unused classes
- Image lazy loading (`loading="lazy"`)
- No unnecessary re-renders (memoization where applicable)
- Semantic HTML for better crawlability

## Mock Data

Products are stored in `src/hooks/useProducts.js` with:
- Title, description, price, isFree flag
- Author name and ID
- Image URL, demo URL
- Rating and review count
- Category and tags
- License information

Replace with real API calls:
```js
export function useProducts() {
  // Replace setTimeout with actual fetch
  const response = await fetch('/api/products')
  const data = await response.json()
}
```

## Integration Points

### Authentication
- Stub form submission in LoginPage, SignupPage
- Replace `useAuth` stub with actual OAuth/JWT logic

### Payment Processing
- Checkout page has placeholder for Stripe/PayPal
- Add card element integration: `<StripeElement>`

### File Upload
- UploadPage has stub file input
- Integrate with file upload service (AWS S3, Cloudinary, etc.)

### Backend API
- Replace mock `useProducts` hook with real fetch calls
- Update mutation handlers (create, update, delete products)
- Add error handling and loading states

## Accessibility Audit Checklist (WCAG 2.1 AA)

- [ ] **Semantic HTML** – All pages use proper heading hierarchy (h1, h2, h3)
- [ ] **Navigation** – `<nav>` landmark with skip-to-main link
- [ ] **Alt Text** – All product images have descriptive alt text
- [ ] **Color Contrast** – Text meets 4.5:1 ratio (checked with Axe/WAVE)
- [ ] **Focus Indicators** – All interactive elements show focus ring
- [ ] **Keyboard Navigation** – Tab order is logical, no keyboard traps
- [ ] **Forms** – All inputs have associated labels
- [ ] **Error Messages** – Inline error display with aria-invalid
- [ ] **Images** – Product preview images are properly optimized
- [ ] **Links** – All links have descriptive text or aria-labels
- [ ] **Modals** – Focus trapped, role="dialog" set, aria-labelledby correct
- [ ] **Rating Stars** – Accessible via aria-label
- [ ] **Dark Mode** – Works with `prefers-color-scheme` and manual toggle
- [ ] **Mobile Touchable** – Button/link hit areas >= 44x44px (Tailwind p-2+)
- [ ] **Screen Reader Testing** – Tested with NVDA/VoiceOver
- [ ] **Page Titles** – Unique, descriptive titles (via React Helmet)
- [ ] **Language** – `lang` attribute on `<html>` (can be added to index.html)
- [ ] **Video/Embeds** – IFrames have title and sandbox attributes

## Testing & Validation

### Run Lighthouse
```bash
# In Chrome DevTools, run Lighthouse audit
```

### Check Accessibility
- Use axe DevTools browser extension
- Use WAVE by WebAIM
- Test with screen readers (NVDA, VoiceOver)

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Environment Variables

Currently using no environment variables. To add:
```env
VITE_API_BASE_URL=https://api.example.com
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

Install:
```bash
npm install dotenv
```

## Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview

# Lint code
npm lint
```

## Future Enhancements

📋 **User Authentication** – Integrate OAuth 2.0 or OIDC  
💳 **Payment Gateway** – Stripe or PayPal integration  
📊 **Analytics** – Track user behavior, conversion rates  
🔍 **Search Optimization** – Full-text search, filters, faceted navigation  
⭐ **Reviews & Ratings** – User reviews with moderation  
💬 **Comments/Messaging** – Seller-buyer communication  
📱 **Mobile App** – React Native wrapper  
🌐 **Internationalization** – Multi-language support  
📧 **Email Notifications** – Order confirmations, wishlists  
📈 **Admin Panel** – Product management, analytics dashboard  

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## License

MIT – Free to use, modify, and distribute

---

**Built with ❤️ using React, Tailwind CSS, and React Router**
