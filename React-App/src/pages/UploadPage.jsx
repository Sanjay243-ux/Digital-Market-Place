import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../contexts/AuthContext'
import InputField from '../components/InputField'
import Button from '../components/Button'

export default function UploadPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'portfolio',
    price: '0',
    isFree: true,
    license: 'MIT',
    tags: '',
    demoUrl: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Stub: Replace with actual API call
    alert('Product uploaded successfully! (This is a demonstration.)')
    setFormData({
      title: '',
      description: '',
      category: 'portfolio',
      price: '0',
      isFree: true,
      license: 'MIT',
      tags: '',
      demoUrl: '',
    })
  }

  return (
    <>
      <Helmet>
        <title>Upload Product – Digital Marketplace</title>
      </Helmet>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Submit Your Template</h1>

        {user ? (
          <form onSubmit={handleSubmit} className="card p-6 space-y-6">
            {/* Basic Info */}
            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Product Details</legend>
              <InputField
                label="Product Title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="input-field"
                  placeholder="Describe your template..."
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="portfolio">Portfolio</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="dashboard">Dashboard</option>
                    <option value="landing">Landing Page</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="license" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    License
                  </label>
                  <select
                    id="license"
                    name="license"
                    value={formData.license}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="MIT">MIT</option>
                    <option value="GPL">GPL</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              <InputField
                label="Tags (comma-separated)"
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="React, Tailwind, Responsive"
              />
            </fieldset>

            {/* Pricing */}
            <fieldset className="space-y-4 pb-6 border-b dark:border-gray-700">
              <legend className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pricing</legend>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isFree"
                  checked={formData.isFree}
                  onChange={handleChange}
                  className="w-4 h-4 rounded accent-indigo-600"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Make this template free</span>
              </label>

              {!formData.isFree && (
                <InputField
                  label="Price (USD)"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                />
              )}
            </fieldset>

            {/* Demo */}
            <InputField
              label="Live Demo URL (optional)"
              type="url"
              name="demoUrl"
              value={formData.demoUrl}
              onChange={handleChange}
              placeholder="https://demo.example.com"
            />

            {/* Placeholder for file upload */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-dashed border-blue-300 dark:border-blue-700 rounded-lg p-8 text-center">
              <svg className="w-12 h-12 mx-auto text-blue-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">Upload your template files</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Click to browse or drag and drop (ZIP recommended)</p>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Submit Template
            </Button>
          </form>
        ) : (
          <div className="card p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">You need to log in to upload templates.</p>
            <Button onClick={() => window.location.href = '/account/login'}>
              Login
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
