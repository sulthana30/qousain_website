import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { SlidersHorizontal, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Product } from '../types/database'

export default function Shop() {
  const [searchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')

  const [showFilters, setShowFilters] = useState(true)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [priceRange, setPriceRange] = useState<number>(8000)
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam ?? 'all')

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'home_decor', label: 'Home Decor' },
    { value: 'bags', label: 'Bags & Accessories' },
    { value: 'gifts', label: 'Gift Items' },
    { value: 'custom', label: 'Custom Creations' },
  ]

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      let query = supabase.from('products').select('*')

      if (selectedCategory && selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory)
      }

      const { data, error } = await query.order('created_at', { ascending: false })

      if (error) console.error(error)
      else setProducts(data || [])
      setLoading(false)
    }

    fetchProducts()
  }, [selectedCategory])

  // Apply price filter client-side
  const filteredProducts = products.filter((p) => p.price <= priceRange)

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-gradient-to-r from-forest-700 to-sage-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold mb-3">Shop All Products</h1>
          <p className="text-cream-100 text-lg">Discover sustainable handmade treasures</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredProducts.length}</span> products
          </p>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-md"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters */}
          {showFilters && (
            <aside className="w-full lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-md p-6 sticky top-20">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-forest-800">Filters</h2>
                  <button onClick={() => setShowFilters(false)} className="lg:hidden text-gray-500">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Category filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat.value} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={cat.value}
                          checked={selectedCategory === cat.value}
                          onChange={() => setSelectedCategory(cat.value)}
                          className="accent-forest-600"
                        />
                        <span className="text-sm text-gray-700">{cat.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price filter */}
                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
                  <input
                    type="range"
                    min="0"
                    max="8000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-forest-600"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>₹0</span>
                    <span>₹{priceRange.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Products grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-md h-80 animate-pulse">
                    <div className="bg-gray-200 h-48 rounded-t-2xl" />
                    <div className="p-4 space-y-2">
                      <div className="bg-gray-200 h-4 rounded w-3/4" />
                      <div className="bg-gray-200 h-4 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <p className="text-lg">No products found for the selected filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id.toString()}
                    title={product.name}
                    price={product.price}
                    image={product.image_url}
                    ecoDescription={product.impact_text || product.description}
                    stock={product.stock === 0 ? 'out_of_stock' : product.stock <= 5 ? 'low_stock' : 'in_stock'}
                    stockCount={product.stock <= 5 ? product.stock : undefined}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
