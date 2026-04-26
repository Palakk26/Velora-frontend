import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import api from '../services/api';
import { useLocation } from 'react-router-dom';

const mockProducts = [
  { id: 1, name: 'Luxury Gift Hamper', price: 1299, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop', category: 'Birthday' },
  { id: 2, name: 'Personalized Memory Box', price: 899, image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop', category: 'Personalized' },
  { id: 3, name: 'Couple Gift Hamper', price: 1499, image: 'https://images.unsplash.com/photo-1513885535804-0994d2165e31?q=80&w=600&auto=format&fit=crop', category: 'Anniversary' },
  { id: 4, name: 'Scented Soy Candle', price: 499, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop', category: 'Birthday' },
  { id: 5, name: 'Engraved Watch', price: 2499, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop', category: 'Personalized' },
  { id: 6, name: 'Premium Chocolates', price: 799, image: 'https://images.unsplash.com/photo-1542843137-87f188flaeeb?q=80&w=600&auto=format&fit=crop', category: 'Anniversary' },
];

const Shop = () => {
  const [products, setProducts] = useState(mockProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const location = useLocation();

  useEffect(() => {
    // Check if category is passed in URL
    const queryParams = new URLSearchParams(location.search);
    const categoryParam = queryParams.get('category');
    if (categoryParam) {
      setCategory(categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1));
    }
  }, [location]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/api/products/available');
        if (res.data && res.data.data && res.data.data.length > 0) {
          const mappedProducts = res.data.data.map(p => ({
            ...p,
            image: p.imageUrl || null
          }));
          setProducts(mappedProducts);
        }
      } catch (error) {
        console.log("Using mock data for shop");
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || product.category.toLowerCase().includes(category.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Birthday', 'Anniversary', 'Personalized', 'Corporate', 'Wedding'];

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0">
          <h1 className="text-3xl font-serif text-primary">Our Shop</h1>
          
          <div className="flex space-x-4 w-full md:w-auto">
            <div className="relative flex-grow md:flex-grow-0">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full md:w-64"
              />
              <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
            </div>
            <button className="btn-outline flex items-center space-x-2 px-4">
              <Filter className="w-5 h-5" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex space-x-4 overflow-x-auto hide-scrollbar mb-8 pb-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                category === cat || (category.toLowerCase().includes(cat.toLowerCase()) && cat !== 'All')
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              <p className="text-xl">No products found.</p>
              <button 
                onClick={() => {setSearchTerm(''); setCategory('All');}}
                className="mt-4 text-gold hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Shop;
