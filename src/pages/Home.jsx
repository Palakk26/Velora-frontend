import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Gift, Heart, Sparkles, Star, Mic, RotateCcw, ShieldCheck, Headphones, Award,Crown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchAvailableProducts } from '../services/api';
import heroimg from '../assets/heroimg.png';
import heroimg2 from '../assets/heroimg2.png';
import heroimg3 from '../assets/heroimg3.png';
import heroimg4 from '../assets/heroimg4.png';

const heroImages = [heroimg, heroimg2, heroimg3, heroimg4];

const categories = [
  { name: 'Birthday Gifts', icon: Gift },
  { name: 'Anniversary Gifts', icon: Heart },
  { name: 'Wedding Gifts', icon: Sparkles }, // Using Sparkles as Rings substitute
  { name: 'Corporate Gifts', icon: Award },
  { name: 'Personalized Gifts', icon: Crown }, 
  { name: 'New Arrivals', icon: Star }
];

const mockProducts = [
  { id: 1, name: 'Luxury Gift Hamper', price: 1299, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Personalized Memory Box', price: 899, image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Couple Gift Hamper', price: 1499, image: 'https://images.unsplash.com/photo-1513885535804-0994d2165e31?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Scented Soy Candle', price: 499, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop' }
];

const features = [
  { title: "Secure Payment", desc: "100% protected", icon: ShieldCheck },
  { title: "Easy Returns", desc: "Hassle free returns", icon: RotateCcw },
  { title: "24/7 Support", desc: "We're here to help", icon: Headphones },
  { title: "Premium Quality", desc: "Finest products, curated for you", icon: Award }
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const products = await fetchAvailableProducts();
        setFeaturedProducts(products.length > 0 ? products.slice(0, 4) : mockProducts);
      } catch (err) {
        console.log('Using mock data for featured products');
        setFeaturedProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-cream pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 sm:pt-12 sm:pb-24 overflow-hidden rounded-t-[1rem] rounded-b-[3rem] mx-4 sm:mx-8 mt-4 shadow-sm min-h-[30rem] sm:min-h-[38rem]">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              className="absolute inset-0"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/40 transition-opacity duration-700" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {currentImageIndex === 0 && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium text-white leading-tight mb-6">
                Find Perfect<br />
                <span className="text-gold">Gifts</span> in <span className="text-gold">Seconds</span>
              </h1>
              <p className="text-base sm:text-lg text-white/80 mb-8 max-w-xl">
                Powered by AI recommendations and voice search for effortless gift discovery.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/shop" className="btn-primary flex items-center space-x-2 hover:bg-gold-dark">
                  <span>SHOP NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 border border-white/40 text-white">
                  <Sparkles className="w-4 h-4 text-amber-700" />
                  <span>AI Shopping Assistant</span>
                </span>
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 border border-white/40 text-white">
                  <Mic className="w-4 h-4 text-amber-700" />
                  <span>Voice Search</span>
                </span>
              </div>
            </motion.div>
          )}

        </div>

          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center space-x-2">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-gold w-10' : 'bg-white/50 w-4'}`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
      </section>

      {/* Categories Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-20">
        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between overflow-x-auto hide-scrollbar space-x-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link key={idx} to={`/shop?category=${cat.name}`} className="flex flex-col items-center min-w-[100px] group">
                <div className="w-14 h-14 rounded-full bg-cream-dark flex items-center justify-center mb-3 group-hover:bg-gold transition-colors duration-300">
                  <Icon className="w-6 h-6 text-gold group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-xs font-medium text-center text-primary group-hover:text-gold">{cat.name}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center mb-12">
          <p className="text-gold text-sm font-bold tracking-widest uppercase mb-2">Our Collection</p>
          <h2 className="text-3xl font-serif text-primary">Featured Gifts</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4"></div>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-10">Loading featured products...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Features Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 border-t border-gray-200 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex items-center space-x-4">
                <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <div>
                  <h4 className="font-semibold text-sm text-primary">{feature.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{feature.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

    </div>
  );
};

export default Home;
