import { Link } from 'react-router-dom';
import { Recycle, Package, Leaf, Home as HomeIcon, ShoppingBag, Gift, Sparkles, Star } from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Product } from '../types/database';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  // Fetch 4 real products from DB — newest in-stock items
  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .gt('stock', 0)
      .order('created_at', { ascending: false })
      .limit(4)
      .then(({ data }) => {
        if (data) setFeaturedProducts(data);
      });
  }, []);

  const impactStats = [
    { label: 'Waste Reused', value: '12,500+ kg', icon: Recycle },
    { label: 'Products Crafted', value: '3,200+', icon: Package },
    { label: 'Eco Packaging Used', value: '100%', icon: Leaf },
  ];

  const categories = [
    {
      id: 'home_decor',
      name: 'Home Decor',
      icon: HomeIcon,
      image: 'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'bags',
      name: 'Bags',
      icon: ShoppingBag,
      image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'gifts',
      name: 'Gift Items',
      icon: Gift,
      image: 'https://images.pexels.com/photos/6194379/pexels-photo-6194379.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 'custom',
      name: 'Custom Creations',
      icon: Sparkles,
      image: 'https://images.pexels.com/photos/6045250/pexels-photo-6045250.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Absolutely love the quality and the story behind each piece. Knowing my purchase helps the environment makes it even more special!',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: "The craftsmanship is outstanding. These aren't just products, they're works of art with a purpose.",
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'I ordered a custom piece and the team was incredibly responsive. The final product exceeded my expectations!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  const instagramImages = [
    'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/6194379/pexels-photo-6194379.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/6045250/pexels-photo-6045250.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4207707/pexels-photo-4207707.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/5418320/pexels-photo-5418320.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-sage-100 via-cream-100 to-forest-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-forest-800 mb-6 leading-tight">
                Turning Waste Into Useful Art
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Discover unique handcrafted products made from recycled materials. Every purchase supports sustainable living and traditional craftsmanship.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop"><Button size="lg">Shop Now</Button></Link>
                <Link to="/custom-order"><Button variant="outline" size="lg">Request Custom Design</Button></Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6045250/pexels-photo-6045250.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Handmade crafts"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center p-8 bg-gradient-to-br from-forest-50 to-sage-50 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-500 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-forest-700 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-forest-800 mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg">Explore our curated collections of sustainable products</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-800/50 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <category.icon className="w-8 h-8 mb-2" />
                  <h3 className="text-xl font-semibold mb-1">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products — real data from DB */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-forest-800 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Handpicked sustainable treasures</p>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-md h-80 animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-t-2xl" />
                  <div className="p-4 space-y-2">
                    <div className="bg-gray-200 h-4 rounded w-3/4" />
                    <div className="bg-gray-200 h-4 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredProducts.map((product) => (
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

          <div className="text-center">
            <Link to="/shop">
              <Button variant="outline" size="lg">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-sage-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-forest-800 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 text-lg">Real stories from people who care about the planet</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{t.text}"</p>
                <div className="flex items-center">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <p className="font-semibold text-gray-800">{t.name}</p>
                    <p className="text-sm text-gray-500">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-forest-800 mb-4">Follow Our Journey</h2>
            <p className="text-gray-600 text-lg">@repurposecraft on Instagram</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((image, index) => (
              <a key={index} href="#" className="relative overflow-hidden rounded-lg aspect-square group">
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-forest-900 opacity-0 group-hover:opacity-30 transition-opacity" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-br from-forest-700 to-sage-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Leaf className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl font-serif font-bold mb-4">Join Our Green Community</h2>
          <p className="text-xl mb-8 text-cream-100">
            Get exclusive updates on new products, sustainability tips, and special offers
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-sage-400"
            />
            <Button type="submit" variant="secondary" size="lg">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
