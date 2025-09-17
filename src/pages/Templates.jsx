import { useState } from 'react'
import { useAppStore } from '../store'
import { 
  Search, 
  Filter, 
  Star, 
  Crown,
  Eye,
  Download,
  Grid,
  List
} from 'lucide-react'

export function Templates() {
  const { templates } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const categories = ['all', 'Fashion', 'Art & Design', 'Business', 'Food & Beverage', 'Technology']

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Template Marketplace</h1>
        <p className="text-text-secondary">Jumpstart your store with professionally designed templates</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
          <input
            type="text"
            placeholder="Search templates..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            className="input w-auto"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Templates */}
      <div className="card bg-gradient-to-r from-primary/10 to-purple-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Featured Templates</h2>
          <Crown className="w-6 h-6 text-yellow-500" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {templates.slice(0, 3).map(template => (
            <div key={template.id} className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-video bg-gray-200 relative">
                <img 
                  src={template.preview} 
                  alt={template.name}
                  className="w-full h-full object-cover"
                />
                {template.isPremium && (
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Premium
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-text-primary">{template.name}</h3>
                <p className="text-sm text-text-secondary">{template.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">4.8</span>
                  </div>
                  <button className="btn-primary text-sm">Use Template</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Templates Grid/List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">
            All Templates ({filteredTemplates.length})
          </h2>
          <button className="btn-secondary flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </button>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map(template => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTemplates.map(template => (
              <TemplateListItem key={template.id} template={template} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function TemplateCard({ template }) {
  return (
    <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video bg-gray-200 relative group">
        <img 
          src={template.preview} 
          alt={template.name}
          className="w-full h-full object-cover"
        />
        {template.isPremium && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Premium
          </div>
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
          <button className="bg-white text-text-primary p-2 rounded-lg hover:bg-gray-100">
            <Eye className="w-5 h-5" />
          </button>
          <button className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">
            Use Template
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-text-primary mb-1">{template.name}</h3>
        <p className="text-sm text-text-secondary mb-3">{template.category}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <Star className="w-4 h-4 text-gray-300" />
            <span className="text-sm text-text-secondary ml-1">(24)</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Download className="w-4 h-4 text-text-secondary" />
            <span className="text-sm text-text-secondary">1.2k</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function TemplateListItem({ template }) {
  return (
    <div className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:bg-gray-50">
      <div className="w-24 h-16 bg-gray-200 rounded flex-shrink-0">
        <img 
          src={template.preview} 
          alt={template.name}
          className="w-full h-full object-cover rounded"
        />
      </div>
      
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <h3 className="font-semibold text-text-primary">{template.name}</h3>
          {template.isPremium && (
            <Crown className="w-4 h-4 text-yellow-500" />
          )}
        </div>
        <p className="text-sm text-text-secondary">{template.category}</p>
      </div>
      
      <div className="flex items-center space-x-1">
        <Star className="w-4 h-4 text-yellow-400 fill-current" />
        <span className="text-sm font-medium">4.8</span>
        <span className="text-sm text-text-secondary">(24)</span>
      </div>
      
      <div className="flex items-center space-x-3">
        <button className="btn-secondary">
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </button>
        <button className="btn-primary">Use Template</button>
      </div>
    </div>
  )
}