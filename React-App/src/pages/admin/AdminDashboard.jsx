import { Helmet } from 'react-helmet-async'
import Button from '../../components/Button'

export default function AdminDashboard() {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard – Digital Marketplace</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Sales', value: '$12,450', change: '+12.5%' },
            { title: 'Products', value: '432', change: '+8' },
            { title: 'Users', value: '1,234', change: '+45' },
            { title: 'Transactions', value: '567', change: '+23' },
          ].map((stat) => (
            <div key={stat.title} className="card p-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Sections */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Management */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Product Management</h2>
            <div className="space-y-3 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Manage all products, edit details, set pricing, and update listings.</p>
              <div className="bg-gray-100 dark:bg-gray-800 rounded p-4 text-sm text-gray-600 dark:text-gray-400">
                [Mock Product List Table]
              </div>
            </div>
            <Button variant="primary">Manage Products</Button>
          </div>

          {/* User Management */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">User Management</h2>
            <div className="space-y-3 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">View user accounts, verify sellers, and manage permissions.</p>
              <div className="bg-gray-100 dark:bg-gray-800 rounded p-4 text-sm text-gray-600 dark:text-gray-400">
                [Mock User List Table]
              </div>
            </div>
            <Button variant="primary">Manage Users</Button>
          </div>

          {/* Sales Reports */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Sales Reports</h2>
            <div className="space-y-3 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">View detailed sales analytics, revenue trends, and top-selling products.</p>
              <div className="bg-gray-100 dark:bg-gray-800 rounded p-4 text-sm text-gray-600 dark:text-gray-400">
                [Mock Chart/Graph]
              </div>
            </div>
            <Button variant="primary">View Reports</Button>
          </div>

          {/* Settings */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Settings</h2>
            <div className="space-y-3 mb-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Configure marketplace settings, commission rates, and policies.</p>
            </div>
            <Button variant="primary">Configure Settings</Button>
          </div>
        </div>
      </div>
    </>
  )
}
