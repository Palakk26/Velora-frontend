import React, { useContext } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { WishlistContext } from '../context/WishlistContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to add items to cart.");
      navigate('/login');
      return;
    }
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to use your wishlist.");
      navigate('/login');
      return;
    }
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      toast.success(`${product.name} added to wishlist!`);
    } else {
      toast.success(`${product.name} removed from wishlist!`);
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-xl shadow-sm hover:shadow-xl overflow-hidden flex flex-col relative"
    >
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden flex-grow">
        <button 
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-sm transition-colors ${isInWishlist(product.id) ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
        </button>

        <img 
          src={product.image || "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop"} 
          alt={product.name} 
          className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        
      </Link>
      
      <div className="p-4 border-t border-gray-50 flex flex-col justify-between">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-medium text-primary line-clamp-1 mb-1 group-hover:text-gold transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center space-x-2 mt-2">
          <span className="font-sans font-bold text-lg">₹{product.price}</span>
          <span className="font-sans text-sm text-gray-400 line-through">₹{Math.round(product.price * 1.3)}</span>
        </div>
        <button 
          onClick={handleAddToCart}
          className="mt-4 w-full py-2 border border-primary text-primary rounded-lg font-medium text-sm hover:bg-primary hover:text-white transition-colors flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Quick Add</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
