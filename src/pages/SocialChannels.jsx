import { useAppStore } from '../store'
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  Plus,
  CheckCircle,
  AlertCircle,
  Clock,
  ExternalLink,
  Settings,
  Sync
} from 'lucide-react'

const platformIcons = {
  Instagram,
  Facebook,
  Twitter,
  TikTok: Youtube, // Using Youtube as placeholder for TikTok
}

const platformColors = {
  Instagram: 'from-purple-500 to-pink-500',
  Facebook: 'from-blue-600 to-blue-700',
  Twitter: 'from-blue-400 to-blue-500',
  TikTok: 'from-gray-800 to-gray-900',
}

export function SocialChannels() {
  const { socialChannels, connectSocialChannel, products } = useAppStore()

  const availablePlatforms = [
    { id: 'instagram', name: 'Instagram', description: 'Sell directly through Instagram Shopping' },
    { id: 'facebook', name: 'Facebook', description: 'Create Facebook Shop and sell on Marketplace' },
    { id: 'tiktok', name: 'TikTok', description: 'Reach Gen Z through TikTok Shop' },
    { id: 'twitter', name: 'Twitter', description: 'Tweet your products with buy buttons' },
  ]

  const connectedChannels = socialChannels.filter(channel => channel.connected)
  const pendingChannels = socialChannels.filter(channel => !channel.connected)

  const handleConnect = (channelId) => {
    // Simulate OAuth flow
    setTimeout(() => {
      connectSocialChannel(channelId)
    }, 1500)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'synced':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Social Channels</h1>
        <p className="text-text-secondary">Connect your store to social media platforms and expand your reach</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Connected Channels</p>
              <p className="text-2xl font-bold text-text-primary">{connectedChannels.length}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Products Synced</p>
              <p className="text-2xl font-bold text-text-primary">{products.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Sync className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Social Sales</p>
              <p className="text-2xl font-bold text-text-primary">$3,247</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Instagram className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Reach</p>
              <p className="text-2xl font-bold text-text-primary">12.4K</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <ExternalLink className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Connected Channels */}
      {connectedChannels.length > 0 && (
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Connected Channels</h2>
          <div className="space-y-4">
            {connectedChannels.map(channel => {
              const Icon = platformIcons[channel.platform]
              const colorClass = platformColors[channel.platform]
              
              return (
                <div key={channel.channelId} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{channel.platform}</h3>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(channel.syncStatus)}
                        <span className="text-sm text-text-secondary capitalize">
                          {channel.syncStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button className="btn-secondary flex items-center">
                      <Sync className="w-4 h-4 mr-2" />
                      Sync Now
                    </button>
                    <button className="p-2 rounded-lg hover:bg-gray-100">
                      <Settings className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Available Platforms */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Available Platforms</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {availablePlatforms.map(platform => {
            const isConnected = connectedChannels.some(c => c.platform === platform.name)
            const isPending = pendingChannels.some(c => c.platform === platform.name)
            const Icon = platformIcons[platform.name]
            const colorClass = platformColors[platform.name]
            
            return (
              <div key={platform.id} className="border border-border rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colorClass} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary">{platform.name}</h3>
                    <p className="text-sm text-text-secondary">{platform.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-text-secondary">
                    Estimated reach: {Math.floor(Math.random() * 50 + 10)}K users
                  </div>
                  
                  {isConnected ? (
                    <span className="flex items-center text-green-600 text-sm font-medium">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Connected
                    </span>
                  ) : isPending ? (
                    <span className="flex items-center text-yellow-600 text-sm font-medium">
                      <Clock className="w-4 h-4 mr-1" />
                      Connecting...
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleConnect(platform.id)}
                      className="btn-primary flex items-center"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Connect
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Product Sync Status */}
      <div className="card">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Product Sync Status</h2>
        <div className="space-y-3">
          {products.map(product => (
            <div key={product.productId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded"></div>
                <div>
                  <div className="font-medium text-text-primary">{product.name}</div>
                  <div className="text-sm text-text-secondary">${product.price}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                {connectedChannels.map(channel => {
                  const Icon = platformIcons[channel.platform]
                  return (
                    <div key={channel.channelId} className="flex items-center space-x-1">
                      <Icon className="w-4 h-4 text-text-secondary" />
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}