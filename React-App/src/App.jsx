import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { CartProvider } from './contexts/CartContext'

// Layouts
import MainLayout from './layouts/MainLayout'

// Pages (with lazy loading for larger pages)
import HomePage from './pages/HomePage'
import ProductListPage from './pages/ProductListPage'
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const AuthorPage = lazy(() => import('./pages/AuthorPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const UploadPage = lazy(() => import('./pages/UploadPage'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const SignupPage = lazy(() => import('./pages/auth/SignupPage'))
const ForgotPage = lazy(() => import('./pages/auth/ForgotPage'))

// Loading component
const Spinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
)

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <BrowserRouter>
              <MainLayout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductListPage />} />
                  <Route 
                    path="/product/:id" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <ProductDetailPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/author/:id" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <AuthorPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/cart" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <CartPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/checkout" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <CheckoutPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/submit" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <UploadPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/account/login" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <LoginPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/account/signup" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <SignupPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/account/forgot" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <ForgotPage />
                      </Suspense>
                    } 
                  />
                  <Route 
                    path="/admin/*" 
                    element={
                      <Suspense fallback={<Spinner />}>
                        <AdminDashboard />
                      </Suspense>
                    } 
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </MainLayout>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </HelmetProvider>
  )
}

export default App
