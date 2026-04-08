import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useCart } from '../contexts/CartContext'
import { formatPrice } from '../utils/helpers'
import Button from '../components/Button'

export default function CartPage() {
  const navigate = useNavigate()
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping Cart – Digital Marketplace</title>
        </Helmet>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Start shopping to add items to your cart.</p>
          <Button onClick={() => navigate('/products')}>Browse Templates</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart – Digital Marketplace</title>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2">
            <div className="card divide-y dark:divide-gray-700">
              {items.map((item) => (
                <div key={item.id} className="p-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">by {item.author}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">
                        {formatPrice(item.price)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card p-6 sticky top-20">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Order Summary</h2>
              
              <div className="space-y-3 pb-4 border-b dark:border-gray-700">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax</span>
                  <span>${(total * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-gray-900 dark:text-white text-lg py-4 mb-4">
                <span>Total</span>
                <span>${(total * 1.1).toFixed(2)}</span>
              </div>

              <Button
                size="lg"
                className="w-full mb-3"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => navigate('/products')}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
