import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Palette, 
  TestTube, 
  Share2, 
  Sparkles,
  ArrowRight,
  Check,
  Star,
  Menu,
  X
} from 'lucide-react'
import { motion } from 'framer-motion'

export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: Palette,
      title: 'Drag-and-Drop Builder',
      description: 'Create stunning headless storefronts without coding. Visual, intuitive interface with responsive templates.'
    },
    {
      icon: TestTube,
      title: 'A/B Testing & Automation',
      description: 'Built-in tools to test elements and implement conversion-focused automation flows.'
    },
    {
      icon: Share2,
      title: 'Social Commerce',
      description: 'Seamlessly integrate with Instagram, Facebook, and TikTok for direct social selling.'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Creative',
      description: 'Generate compelling product copy, images, and personalize experiences with AI.'
    }
  ]

  const pricing = [
    {
      name: 'Starter',
      price: '$49',
      description: 'Perfect for new creative entrepreneurs',
      features: [
        'Basic drag-and-drop builder',
        '1 store, up to 50 products',
        'Standard templates',
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: '$99',
      description: 'Advanced features for growing businesses',
      features: [
        'Advanced A/B testing',
        '3 stores, unlimited products',
        'Social channel integrations',
        'Priority support',
        'Custom domains'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '$199',
      description: 'Full suite for established brands',
      features: [
        'All features included',
        'Unlimited stores',
        'AI creative assistant',
        'White-label options',
        'Dedicated support'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-white">ConvertFlow</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="text-white/80 hover:text-white transition-colors">Pricing</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
              <Link to="/app" className="btn-primary">
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-white/20"
            >
              <div className="space-y-4">
                <a href="#features" className="block text-white/80 hover:text-white transition-colors">Features</a>
                <a href="#pricing" className="block text-white/80 hover:text-white transition-colors">Pricing</a>
                <a href="#contact" className="block text-white/80 hover:text-white transition-colors">Contact</a>
                <Link to="/app" className="block btn-primary text-center">
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Create's in the business
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Build conversion-optimized headless stores with our drag-and-drop builder. 
                Test, automate, and sell across social channels with AI-powered creative tools.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-white/90">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>No coding required - visual drag-and-drop builder</span>
                </div>
                <div className="flex items-center space-x-3 text-white/90">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>Built-in A/B testing and conversion automation</span>
                </div>
                <div className="flex items-center space-x-3 text-white/90">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>Native social commerce integrations</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/app" className="btn-primary flex items-center justify-center">
                  Start Building Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <button className="btn-outline text-white border-white hover:bg-white hover:text-gray-900">
                  Watch Demo
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Mobile mockup */}
              <div className="relative mx-auto w-72 h-[600px] bg-gray-900 rounded-3xl p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                  {/* Phone header */}
                  <div className="bg-gray-100 px-4 py-3 flex items-center justify-between">
                    <div className="text-sm font-medium">Preview</div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* App content */}
                  <div className="p-4 space-y-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-4 text-white">
                      <h3 className="font-bold mb-2">Limited Time</h3>
                      <p className="text-sm opacity-90">30% off all items</p>
                      <button className="bg-white text-purple-600 px-3 py-1 rounded text-sm font-medium mt-2">
                        Shop Now
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-100 rounded-lg p-3">
                        <div className="bg-gray-200 rounded h-20 mb-2"></div>
                        <div className="text-xs font-medium">Art Print</div>
                        <div className="text-xs text-gray-600">$29.99</div>
                      </div>
                      <div className="bg-gray-100 rounded-lg p-3">
                        <div className="bg-gray-200 rounded h-20 mb-2"></div>
                        <div className="text-xs font-medium">Digital Bundle</div>
                        <div className="text-xs text-gray-600">$19.99</div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">Customer Review</span>
                      </div>
                      <p className="text-xs text-gray-600">"Amazing quality and fast shipping!"</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg"
              >
                +31% Sales
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg"
              >
                Live A/B Test
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Everything you need to convert visitors into customers
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Our comprehensive platform combines visual design tools, data-driven optimization, 
              and intelligent automation to maximize your conversion rates.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{feature.title}</h3>
                <p className="text-text-secondary">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Choose the plan that scales with you
            </h2>
            <p className="text-xl text-text-secondary">
              Start small and grow into our advanced features as your business expands.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`card relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {plan.price}<span className="text-lg text-text-secondary">/mo</span>
                  </div>
                  <p className="text-text-secondary">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/app" 
                  className={`w-full ${plan.popular ? 'btn-primary' : 'btn-outline'} text-center block`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 bg-gradient-to-r from-primary to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to transform your creative business?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of creative entrepreneurs who've increased their conversion rates by up to 300%.
            </p>
            <Link to="/app" className="btn-secondary bg-white text-primary hover:bg-gray-100">
              Start Your Free Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}