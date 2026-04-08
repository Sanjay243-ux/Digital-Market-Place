import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { validateEmail } from '../../utils/helpers'
import InputField from '../../components/InputField'
import Button from '../../components/Button'

export default function ForgotPage() {
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Stub: Replace with actual API call
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <>
      <Helmet>
        <title>Forgot Password – Digital Marketplace</title>
      </Helmet>
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
            Reset Password
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
            Enter your email address and we'll send you a reset link.
          </p>

          {submitted ? (
            <div className="p-4 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm text-center">
              ✓ Check your email for a password reset link
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <InputField
                label="Email Address"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setErrors({})
                }}
                error={errors.email}
                required
              />

              <Button type="submit" size="lg" className="w-full">
                Send Reset Link
              </Button>
            </form>
          )}

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
            Remember your password?{' '}
            <Link to="/account/login" className="text-indigo-600 hover:underline dark:text-indigo-400 font-medium">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  )
}
