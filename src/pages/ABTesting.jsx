import { useState } from 'react'
import { useAppStore } from '../store'
import { 
  Plus, 
  Play, 
  Pause, 
  Trophy, 
  TrendingUp,
  Calendar,
  Users,
  Target,
  BarChart3
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function ABTesting() {
  const { abTests, addABTest, updateABTest } = useAppStore()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const createTest = (testData) => {
    const newTest = {
      testId: Date.now().toString(),
      storeId: '1',
      ...testData,
      status: 'running',
      startDate: new Date().toISOString(),
      conversions: testData.variants.reduce((acc, variant) => {
        acc[variant] = Math.floor(Math.random() * 50)
        return acc
      }, {}),
      visitors: testData.variants.reduce((acc, variant) => {
        acc[variant] = Math.floor(Math.random() * 500) + 200
        return acc
      }, {})
    }
    addABTest(newTest)
    setShowCreateModal(false)
  }

  const toggleTestStatus = (testId) => {
    const test = abTests.find(t => t.testId === testId)
    const newStatus = test.status === 'running' ? 'paused' : 'running'
    updateABTest(testId, { status: newStatus })
  }

  const getConversionRate = (test, variant) => {
    const conversions = test.conversions[variant] || 0
    const visitors = test.visitors[variant] || 1
    return ((conversions / visitors) * 100).toFixed(1)
  }

  const getWinningVariant = (test) => {
    return Object.keys(test.conversions).reduce((winner, variant) => {
      const currentRate = parseFloat(getConversionRate(test, variant))
      const winnerRate = parseFloat(getConversionRate(test, winner))
      return currentRate > winnerRate ? variant : winner
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">A/B Testing</h1>
          <p className="text-text-secondary">Optimize your conversion rates with data-driven testing</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Test
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Active Tests</p>
              <p className="text-2xl font-bold text-text-primary">{abTests.filter(t => t.status === 'running').length}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Play className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Avg. Improvement</p>
              <p className="text-2xl font-bold text-text-primary">+23.4%</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Total Variants</p>
              <p className="text-2xl font-bold text-text-primary">{abTests.reduce((sum, test) => sum + test.variants.length, 0)}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Completed Tests</p>
              <p className="text-2xl font-bold text-text-primary">{abTests.filter(t => t.status === 'completed').length}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Tests */}
      <div className="space-y-6">
        {abTests.map(test => {
          const winningVariant = getWinningVariant(test)
          const chartData = test.variants.map(variant => ({
            name: variant,
            conversions: test.conversions[variant],
            visitors: test.visitors[variant],
            rate: parseFloat(getConversionRate(test, variant))
          }))

          return (
            <div key={test.testId} className="card">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-text-primary">{test.element}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        test.status === 'running' 
                          ? 'bg-green-100 text-green-700'
                          : test.status === 'paused'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {test.status}
                      </span>
                      <button
                        onClick={() => toggleTestStatus(test.testId)}
                        className="p-2 rounded-lg hover:bg-gray-100"
                      >
                        {test.status === 'running' ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Calendar className="w-4 h-4" />
                      <span>Started {new Date(test.startDate).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-text-primary">Variants:</h4>
                      {test.variants.map(variant => (
                        <div key={variant} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <span className="text-sm font-medium">{variant}</span>
                          {variant === winningVariant && (
                            <Trophy className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:w-2/3">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-text-primary">Conversion Rates</h4>
                    <button className="btn-secondary text-sm">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Detailed Analytics
                    </button>
                  </div>

                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                        formatter={(value, name) => [
                          name === 'rate' ? `${value}%` : value,
                          name === 'rate' ? 'Conversion Rate' : name === 'conversions' ? 'Conversions' : 'Visitors'
                        ]}
                      />
                      <Bar dataKey="rate" fill="hsl(210, 90%, 50%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    {test.variants.map(variant => (
                      <div key={variant} className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-text-primary">{variant}</div>
                        <div className="text-2xl font-bold text-primary">
                          {getConversionRate(test, variant)}%
                        </div>
                        <div className="text-sm text-text-secondary">
                          {test.conversions[variant]} / {test.visitors[variant]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Create Test Modal */}
      {showCreateModal && (
        <CreateTestModal 
          onClose={() => setShowCreateModal(false)}
          onCreate={createTest}
        />
      )}
    </div>
  )
}

function CreateTestModal({ onClose, onCreate }) {
  const [formData, setFormData] = useState({
    element: '',
    variants: ['Variant A', 'Variant B']
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.element && formData.variants.length >= 2) {
      onCreate(formData)
    }
  }

  const addVariant = () => {
    setFormData(prev => ({
      ...prev,
      variants: [...prev.variants, `Variant ${String.fromCharCode(65 + prev.variants.length)}`]
    }))
  }

  const removeVariant = (index) => {
    if (formData.variants.length > 2) {
      setFormData(prev => ({
        ...prev,
        variants: prev.variants.filter((_, i) => i !== index)
      }))
    }
  }

  const updateVariant = (index, value) => {
    setFormData(prev => ({
      ...prev,
      variants: prev.variants.map((variant, i) => i === index ? value : variant)
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Create A/B Test</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Test Element
              </label>
              <input
                type="text"
                className="input"
                placeholder="e.g., Call-to-Action Button"
                value={formData.element}
                onChange={(e) => setFormData(prev => ({ ...prev, element: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Variants
              </label>
              <div className="space-y-2">
                {formData.variants.map((variant, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      className="input flex-1"
                      value={variant}
                      onChange={(e) => updateVariant(index, e.target.value)}
                      required
                    />
                    {formData.variants.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                
                <button
                  type="button"
                  onClick={addVariant}
                  className="btn-outline text-sm w-full"
                >
                  Add Variant
                </button>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Create Test
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}