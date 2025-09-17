import { useAppStore } from '../store'
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Plus,
  ArrowUpRight,
  BarChart3
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const salesData = [
  { name: 'Mon', sales: 1200, visitors: 2400 },
  { name: 'Tue', sales: 1900, visitors: 2600 },
  { name: 'Wed', sales: 1600, visitors: 2200 },
  { name: 'Thu', sales: 2200, visitors: 2800 },
  { name: 'Fri', sales: 2800, visitors: 3200 },
  { name: 'Sat', sales: 3200, visitors: 3600 },
  { name: 'Sun', sales: 2400, visitors: 2900 },
]

export function Dashboard() {
  const { stores, products, abTests } = useAppStore()

  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,426',
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.8%',
      changeType: 'increase',
      icon: TrendingUp,
    },
    {
      title: 'Total Visitors',
      value: '8,249',
      change: '+5.2%',
      changeType: 'increase',
      icon: Users,
    },
    {
      title: 'Orders',
      value: '124',
      change: '+8.1%',
      changeType: 'increase',
      icon: ShoppingCart,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Welcome back! Here's what's happening with your stores.</p>
        </div>
        <button className="btn-primary flex items-center">
          <Plus className="w-5 h-5 mr-2" />
          Create New Store
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <ArrowUpRight className="w-4 h-4 ml-1 text-green-600" />
                </div>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-text-primary">Sales Overview</h3>
            <button className="btn-secondary text-sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Details
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="hsl(210, 90%, 50%)" 
                strokeWidth={3}
                dot={{ fill: "hsl(210, 90%, 50%)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-6">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="bg-green-100 p-2 rounded-full">
                <ShoppingCart className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">New order received</p>
                <p className="text-xs text-text-secondary">Premium Art Print - $29.99</p>
                <p className="text-xs text-text-secondary">2 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="bg-blue-100 p-2 rounded-full">
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">A/B test completed</p>
                <p className="text-xs text-text-secondary">CTA Button Color - Orange won</p>
                <p className="text-xs text-text-secondary">1 hour ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="bg-purple-100 p-2 rounded-full">
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Social sync completed</p>
                <p className="text-xs text-text-secondary">Instagram catalog updated</p>
                <p className="text-xs text-text-secondary">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-primary/10 p-3 rounded-lg">
              <Palette className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-text-primary">Design Your Store</h4>
              <p className="text-sm text-text-secondary">Use our drag-and-drop builder</p>
            </div>
          </div>
        </div>

        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-accent/10 p-3 rounded-lg">
              <TestTube className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-text-primary">Run A/B Tests</h4>
              <p className="text-sm text-text-secondary">Optimize your conversions</p>
            </div>
          </div>
        </div>

        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Share2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-semibold text-text-primary">Connect Social</h4>
              <p className="text-sm text-text-secondary">Expand to social channels</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}