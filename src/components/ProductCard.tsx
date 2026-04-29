import { Heart, ShoppingCart, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

interface ProductCardProps {
  id: string
  image: string
  title: string
  price: number
  ecoDescription?: string
  stock?: 'in_stock' | 'low_stock' | 'out_of_stock'
  stockCount?: number
}

export default function ProductCard({
  id,
  image,
  title,
  price,
  ecoDescription,
  stock = 'in_stock',
  stockCount,
}: ProductCardProps) {
  const navigate = useNavigate()
  const { user, authLoading, cart, wishlist } = useApp()

  const [wishlistBusy, setWishlistBusy] = useState(false)
  const [cartBusy, setCartBusy] = useState(false)

  const productId = Number(id)
  const inWishlist = wishlist.isInWishlist(productId)
  const inCart = cart.isInCart(productId)

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault() // prevent card navigation
    if (authLoading) return
    if (!user) { navigate('/login'); return }
    setWishlistBusy(true)
    await wishlist.toggleItem(productId)
    setWishlistBusy(false)
  }

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (authLoading) return
    if (!user) { navigate('/login'); return }
    setCartBusy(true)
    await cart.addItem(productId, 1)
    setCartBusy(false)
  }

  const getStockLabel = () => {
    if (stock === 'out_of_stock')
      return <span className="text-red-600 text-sm font-medium">Out of Stock</span>
    if (stock === 'low_stock' && stockCount)
      return <span className="text-orange-600 text-sm font-medium">Only {stockCount} Left</span>
    return <span className="text-forest-600 text-sm font-medium">In Stock</span>
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          disabled={wishlistBusy || authLoading}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
          title={!user ? 'Login to save' : inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlistBusy
            ? <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
            : <Heart className={`w-5 h-5 transition-colors ${inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          }
        </button>
      </div>

      <div className="p-5">
        <Link to={`/product/${id}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-forest-600 transition-colors mb-2 line-clamp-2">
            {title}
          </h3>
        </Link>

        {ecoDescription && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{ecoDescription}</p>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-forest-700">
            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(price)}
          </span>
          {getStockLabel()}
        </div>

        <div className="flex space-x-2">
          <Link
            to={`/product/${id}`}
            className="flex-1 px-4 py-2 bg-sage-500 text-white rounded-lg hover:bg-sage-600 transition-colors text-center text-sm font-medium"
          >
            View Details
          </Link>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            disabled={stock === 'out_of_stock' || cartBusy || authLoading}
            className={`p-2 rounded-lg transition-colors disabled:cursor-not-allowed ${
              inCart
                ? 'bg-sage-500 text-white hover:bg-sage-600'
                : 'bg-forest-500 text-white hover:bg-forest-600 disabled:bg-gray-300'
            }`}
            title={inCart ? 'Already in cart' : 'Add to cart'}
          >
            {cartBusy
              ? <Loader2 className="w-5 h-5 animate-spin" />
              : <ShoppingCart className="w-5 h-5" />
            }
          </button>
        </div>
      </div>
    </div>
  )
}
