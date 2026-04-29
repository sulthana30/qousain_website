import { Leaf, Users, Recycle, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-gradient-to-r from-forest-700 to-sage-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">About Repurpose Craft</h1>
          <p className="text-xl text-cream-100 max-w-3xl">
            We believe in transforming waste into beauty while supporting traditional craftsmanship and protecting our planet
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-serif font-bold text-forest-800 mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in 2020, Repurpose Craft began with a simple mission: to reduce waste while creating beautiful, functional products. We started in a small workshop with just three artisans and a vision for a more sustainable future.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Today, we work with over 50 skilled craftspeople who transform discarded materials into unique pieces of art. Every product tells a story of renewal and creativity.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our commitment extends beyond products. We're building a community of conscious consumers who understand that every purchase is a vote for the kind of world we want to live in.
            </p>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/6045250/pexels-photo-6045250.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Artisan at work"
              className="rounded-2xl shadow-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-2xl shadow-md">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-100 rounded-full mb-4">
              <Leaf className="w-8 h-8 text-forest-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Sustainable</h3>
            <p className="text-gray-600">100% recycled and eco-friendly materials</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-md">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-4">
              <Users className="w-8 h-8 text-sage-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Handmade</h3>
            <p className="text-gray-600">Crafted by skilled artisans with care</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-md">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-forest-100 rounded-full mb-4">
              <Recycle className="w-8 h-8 text-forest-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Zero Waste</h3>
            <p className="text-gray-600">Plastic-free packaging and production</p>
          </div>

          <div className="text-center p-6 bg-white rounded-2xl shadow-md">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-sage-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Ethical</h3>
            <p className="text-gray-600">Fair wages and safe working conditions</p>
          </div>
        </div>

        <div className="bg-sage-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-serif font-bold text-forest-800 mb-4">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div>
              <div className="text-4xl font-bold text-forest-700 mb-2">12,500+ kg</div>
              <p className="text-gray-600">Waste Diverted from Landfills</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-forest-700 mb-2">3,200+</div>
              <p className="text-gray-600">Products Created</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-forest-700 mb-2">50+</div>
              <p className="text-gray-600">Artisans Supported</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
