import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { WishlistContext } from '../context/WishlistContext';
import toast from 'react-hot-toast';

const mockProducts = [
  { id: 1, name: 'Luxury Gift Hamper', price: 1299, image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop', category: 'Birthday', description: 'A beautifully curated luxury hamper containing premium chocolates, a scented candle, and personalized items perfect for birthdays.' },
  { id: 2, name: 'Personalized Memory Box', price: 899, image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop', category: 'Personalized', description: 'Store your precious memories in this custom engraved wooden box.' }
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/api/products/${id}`);
        if (res.data && res.data.data) {
          const p = res.data.data;
          setProduct({
            ...p,
            image: p.imageUrl || null
          });
        }
      } catch (error) {
        // Fallback to mock data
        const mockP = mockProducts.find(p => p.id === parseInt(id));
        if (mockP) setProduct(mockP);
        else setProduct(mockProducts[0]); // fallback
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  const handleWishlist = () => {
    if (!user) {
      toast.error("Please log in to use your wishlist.");
      navigate('/login');
      return;
    }

    const wasInWishlist = isInWishlist(product.id);
    toggleWishlist(product);
    toast.success(wasInWishlist ? `${product.name} removed from wishlist!` : `${product.name} added to wishlist!`);
  };

  if (loading) return <div className="min-h-screen bg-cream flex items-center justify-center">Loading...</div>;
  if (!product) return <div className="min-h-screen bg-cream flex items-center justify-center">Product not found</div>;

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="md:w-1/2 p-8 flex items-center justify-center bg-gray-50">
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-w-full h-auto object-contain rounded-xl shadow-md"
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 p-8 lg:p-12">
            <div className="text-sm text-gold font-medium tracking-wider uppercase mb-2">{product.category}</div>
            <h1 className="text-3xl lg:text-4xl font-serif text-primary mb-4">{product.name}</h1>
            <div className="text-2xl font-bold mb-6">₹{product.price}</div>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description || "A wonderful gift item perfect for making any occasion special. Expertly crafted with premium materials to ensure the highest quality."}
            </p>

            {/* Actions */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                >-</button>
                <span className="px-4 py-3 font-medium border-x border-gray-300 w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                >+</button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="btn-primary flex-grow flex items-center justify-center space-x-2 hover:bg-gold active:scale-90 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            </div>

            <div className="flex space-x-4 mb-8">
              <button
                type="button"
                onClick={handleWishlist}
                className={`flex items-center space-x-2 transition-colors text-sm font-medium ${isInWishlist(product.id) ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
              >
                <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                <span>{isInWishlist(product.id) ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-500 hover:text-primary transition-colors text-sm font-medium">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>

            <hr className="border-gray-200 mb-8" />

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-600">
                <Truck className="w-5 h-5 text-gold" />
                <span className="text-sm">Free shipping on orders over ₹1000</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <span className="text-sm">Secure online payment</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600">
                <RotateCcw className="w-5 h-5 text-gold" />
                <span className="text-sm">7-day easy return policy</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
