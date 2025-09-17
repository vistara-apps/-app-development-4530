import { useState } from 'react'
import { useAppStore } from '../store'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { 
  Layout, 
  Grid3X3, 
  Quote, 
  Mail, 
  MousePointer, 
  Type, 
  Image,
  Settings,
  Eye,
  Save,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react'

const iconMap = {
  Layout,
  Grid3X3,
  Quote,
  Mail,
  MousePointer,
  Type,
  Image,
}

function ComponentLibrary({ components }) {
  return (
    <div className="w-80 bg-surface border-r border-border p-4">
      <h3 className="font-semibold text-text-primary mb-4">Components</h3>
      
      <div className="space-y-4">
        {['sections', 'commerce', 'social-proof', 'marketing', 'elements'].map(category => {
          const categoryComponents = components.filter(c => c.category === category)
          if (categoryComponents.length === 0) return null
          
          return (
            <div key={category}>
              <h4 className="text-sm font-medium text-text-secondary mb-2 capitalize">
                {category.replace('-', ' ')}
              </h4>
              <div className="space-y-2">
                {categoryComponents.map(component => {
                  const IconComponent = iconMap[component.icon]
                  return (
                    <div
                      key={component.id}
                      draggable
                      className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-gray-50 cursor-grab active:cursor-grabbing"
                    >
                      <IconComponent className="w-5 h-5 text-text-secondary" />
                      <span className="text-sm font-medium text-text-primary">
                        {component.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SortableComponent({ id, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  )
}

function BuilderCanvas({ pageComponents, onComponentsChange }) {
  function handleDragEnd(event) {
    const { active, over } = event
    
    if (active.id !== over?.id) {
      const oldIndex = pageComponents.findIndex(item => item.id === active.id)
      const newIndex = pageComponents.findIndex(item => item.id === over.id)
      
      const newComponents = [...pageComponents]
      const [reorderedItem] = newComponents.splice(oldIndex, 1)
      newComponents.splice(newIndex, 0, reorderedItem)
      
      onComponentsChange(newComponents)
    }
  }

  return (
    <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={pageComponents.map(c => c.id)} strategy={verticalListSortingStrategy}>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm min-h-screen">
            {pageComponents.length === 0 ? (
              <div className="flex items-center justify-center h-96 text-text-secondary">
                <div className="text-center">
                  <Layout className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Drag components here to build your store</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 p-6">
                {pageComponents.map(component => (
                  <SortableComponent key={component.id} id={component.id}>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-primary transition-colors">
                      <ComponentPreview component={component} />
                    </div>
                  </SortableComponent>
                ))}
              </div>
            )}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}

function ComponentPreview({ component }) {
  switch (component.type) {
    case 'hero':
      return (
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Welcome to My Creative Store
          </h1>
          <p className="text-xl text-text-secondary mb-8">
            Discover unique artworks and creative products
          </p>
          <button className="btn-primary">Shop Now</button>
        </div>
      )
    
    case 'product-grid':
      return (
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="card">
                <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                <h3 className="font-semibold text-text-primary">Product {i}</h3>
                <p className="text-text-secondary">$29.99</p>
                <button className="btn-outline mt-3 w-full">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )
    
    case 'testimonials':
      return (
        <div className="py-12">
          <h2 className="text-2xl font-semibold text-text-primary text-center mb-8">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2].map(i => (
              <div key={i} className="bg-gray-50 p-6 rounded-lg">
                <Quote className="w-8 h-8 text-primary mb-4" />
                <p className="text-text-secondary mb-4">
                  "Amazing quality and fast shipping. Highly recommended!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <div className="font-medium text-text-primary">Customer {i}</div>
                    <div className="text-sm text-text-secondary">Verified Buyer</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    
    default:
      return (
        <div className="py-8 text-center text-text-secondary">
          <div className="font-medium">{component.name}</div>
          <div className="text-sm">Component preview</div>
        </div>
      )
  }
}

export function StoreBuilder() {
  const { builderComponents } = useAppStore()
  const [pageComponents, setPageComponents] = useState([
    { id: '1', type: 'hero', name: 'Hero Section' },
    { id: '2', type: 'product-grid', name: 'Product Grid' },
  ])
  const [viewMode, setViewMode] = useState('desktop')

  return (
    <div className="h-screen flex flex-col">
      {/* Top Toolbar */}
      <div className="bg-surface border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-text-primary">Store Builder</h1>
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-2 rounded ${viewMode === 'desktop' ? 'bg-white shadow-sm' : ''}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('tablet')}
                className={`p-2 rounded ${viewMode === 'tablet' ? 'bg-white shadow-sm' : ''}`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-2 rounded ${viewMode === 'mobile' ? 'bg-white shadow-sm' : ''}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="btn-secondary flex items-center">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </button>
            <button className="btn-primary flex items-center">
              <Save className="w-4 h-4 mr-2" />
              Save
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Builder Area */}
      <div className="flex flex-1 overflow-hidden">
        <ComponentLibrary components={builderComponents} />
        <BuilderCanvas 
          pageComponents={pageComponents} 
          onComponentsChange={setPageComponents}
        />
        
        {/* Properties Panel */}
        <div className="w-80 bg-surface border-l border-border p-4">
          <h3 className="font-semibold text-text-primary mb-4">Properties</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Background Color
              </label>
              <input 
                type="color" 
                className="w-full h-10 rounded border border-border"
                defaultValue="#ffffff"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Padding
              </label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                className="w-full"
                defaultValue="24"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Text Content
              </label>
              <textarea 
                className="input"
                rows="3"
                placeholder="Edit component text..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}