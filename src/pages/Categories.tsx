import { Link } from 'react-router-dom'
import { Home as HomeIcon, ShoppingBag, Gift, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

interface Category {
  category: string
  count: number
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('category')
      .not('category', 'is', null)

    if (error) {
      console.error(error)
      setLoading(false)
      return
    }

    // Clean + group categories
    const counts: Record<string, number> = {}

    data?.forEach((item) => {
      const key = item.category?.trim().toLowerCase()
      if (!key) return

      if (!counts[key]) counts[key] = 0
      counts[key]++
    })

    const formatted = Object.entries(counts).map(([category, count]) => ({
      category,
      count,
    }))

    setCategories(formatted)
    setLoading(false)
  }

  const categoryConfig = {
    home_decor: {
      name: 'Home Decor',
      icon: HomeIcon,
      image:
        'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg',
      description:
        'Transform your space with eco-friendly decorative pieces',
    },
    bags: {
      name: 'Bags & Accessories',
      icon: ShoppingBag,
      image:
        'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg',
      description:
        'Stylish bags and accessories made from upcycled materials',
    },
    gifts: {
      name: 'Gift Items',
      icon: Gift,
      image:
        'https://images.pexels.com/photos/6194379/pexels-photo-6194379.jpeg',
      description: 'Unique gifts that make a difference',
    },
    custom: {
      name: 'Custom Creations',
      icon: Sparkles,
      image:
        'https://images.pexels.com/photos/6045250/pexels-photo-6045250.jpeg',
      description:
        'One-of-a-kind pieces crafted to your specifications',
    },
  }

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest-700 to-sage-700 text-white rounded-2xl p-12 mb-8">
          <h1 className="text-4xl font-serif font-bold mb-4">
            Product Categories
          </h1>
          <p className="text-xl text-cream-100">
            Explore our curated collections of sustainable handmade products
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-600">
            Loading categories...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => {
              const config =
                categoryConfig[
                  cat.category as keyof typeof categoryConfig
                ]

              if (!config) return null

              const Icon = config.icon

              return (
                <Link
                  key={cat.category}
                  to={`/shop?category=${cat.category}`}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={config.image}
                      alt={config.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-800/50 to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <Icon className="w-10 h-10 text-white mb-3" />
                      <h2 className="text-2xl font-serif font-bold text-white mb-2">
                        {config.name}
                      </h2>
                      <p className="text-cream-100">
                        {cat.count} Products
                      </p>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-700">
                      {config.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}