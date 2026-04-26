import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Mic, Truck, Heart, Headphones, LogOut, Package, ChevronDown } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import veloraLogo from '../assets/velora_logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOccasionOpen, setIsOccasionOpen] = useState(false);
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-cream sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-3">
            <Link to="/">
              <img
                src={veloraLogo}
                alt="Velora Logo"
                className="h-20 w-auto object-contain mix-blend-multiply drop-shadow-sm hover:scale-105 transition-transform -ml-2 sm:-ml-4"
              />
            </Link>
            {/* <Link to="/" className="text-2xl font-serif font-bold text-gold flex flex-col items-center">
              <span className="tracking-widest">VELORA</span>
              <span className="text-[10px] tracking-widest text-primary font-sans uppercase">Gift Shop</span>
            </Link> */}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-primary hover:text-gold transition-colors font-medium text-sm uppercase tracking-wide">Home</Link>
            <Link to="/shop" className="text-primary hover:text-gold transition-colors font-medium text-sm uppercase tracking-wide">Shop</Link>
            <div
              className="relative py-6"
              onMouseEnter={() => setIsOccasionOpen(true)}
              onMouseLeave={() => setIsOccasionOpen(false)}
            >
              <Link to="/shop?category=occasion" className="text-primary hover:text-gold transition-colors font-medium text-sm uppercase tracking-wide flex items-center space-x-1">
                <span>Gift by Occasion</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOccasionOpen ? 'rotate-0' : 'rotate-180'}`} />
              </Link>
              <div className={`absolute left-0 top-16 w-48 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-100 transition-all duration-200 z-50 ${isOccasionOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                <div className="py-2">
                  {['Birthday', 'Wedding', 'Festival', 'Valentine', 'Baby Shower', 'Corporate', 'Anniversary'].map((occ) => (
                    <Link
                      key={occ}
                      to={`/shop?category=${occ}`}
                      onClick={() => setIsOccasionOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors"
                    >
                      {occ}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/shop?category=personalized" className="text-primary hover:text-gold transition-colors font-medium text-sm uppercase tracking-wide">Personalized Gifts</Link>
          </div>

          {/* Search, Mic, Profile, Cart */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for gifts..."
                className="bg-white border border-gray-200 rounded-full py-2 pl-10 pr-12 focus:outline-none focus:border-gold w-64 text-sm"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1 bg-gold text-white rounded-full hover:bg-gold-dark transition-colors">
                <Mic className="h-3 w-3" />
              </button>
            </div>

            <button className="p-2 bg-gold text-white rounded-full shadow-sm hover:bg-gold-dark transition-colors flex items-center justify-center h-10 w-10">
              <Mic className="h-5 w-5" />
            </button>

            <div className="relative group cursor-pointer pt-4 pb-4">
              <Link to={user ? "/dashboard" : "/login"}>
                <div className="p-2 border border-gray-200 rounded-full hover:border-gold transition-colors bg-white">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
              </Link>
              
              {/* Profile Dropdown */}
              {user && (
                <div className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="p-4 border-b border-gray-50 flex items-center space-x-3 bg-white rounded-t-xl">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover shadow-sm" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-bold text-lg shadow-sm">
                        <User className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-bold text-primary">Hello, {user.name} 👋</p>
                      <Link to="/dashboard" className="text-xs text-gray-500 hover:text-gold transition-colors">View Profile</Link>
                    </div>
                  </div>
                  <div className="p-2 bg-white">
                    <Link to="/orders" className="flex items-center space-x-3 px-3 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <Package className="h-4 w-4" />
                      <span>My Orders</span>
                    </Link>
                    <Link to="/track-order" className="flex items-center space-x-3 px-3 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <Truck className="h-4 w-4" />
                      <span>Track Order</span>
                    </Link>
                    <Link to="/wishlist" className="flex items-center space-x-3 px-3 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <Heart className="h-4 w-4" />
                      <span>Wishlist</span>
                    </Link>
                    <Link to="/help" className="flex items-center space-x-3 px-3 py-2.5 text-sm text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors">
                      <Headphones className="h-4 w-4" />
                      <span>Help & Support</span>
                    </Link>
                  </div>
                  <div className="p-2 border-t border-gray-50 bg-white rounded-b-xl">
                    <button onClick={logout} className="flex items-center space-x-3 px-3 py-2.5 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Link to={user ? "/cart" : "/login"} className="relative group">
              <div className="p-2 border border-gray-200 rounded-full hover:border-gold transition-colors bg-white">
                <ShoppingBag className="h-5 w-5 text-gray-500 group-hover:text-gold transition-colors" />
                {cartItemsCount > 0 && (
                  <span className="absolute top-0 right-0 bg-gold text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-cream">
                    {cartItemsCount}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile menu and mic button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="p-1.5 bg-gold text-white rounded-full shadow-sm hover:bg-gold-dark transition-colors flex items-center justify-center">
              <Mic className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary hover:text-gold focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <button
            type="button"
            aria-label="Close mobile menu"
            onClick={() => setIsMenuOpen(false)}
            className="absolute inset-0 bg-black/10"
          />
          <div className="relative bg-white shadow-lg absolute top-20 left-0 w-full border-t border-gray-100">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <div className="mb-4 relative">
                <input
                  type="text"
                  placeholder="Search for gifts..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 pl-10 pr-10 focus:outline-none focus:border-gold text-sm"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-primary hover:text-gold hover:bg-cream rounded-md text-base font-medium">Home</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-primary hover:text-gold hover:bg-cream rounded-md text-base font-medium">Shop</Link>
              <Link to={user ? "/dashboard" : "/login"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-primary hover:text-gold hover:bg-cream rounded-md text-base font-medium">Profile</Link>
              <Link to={user ? "/cart" : "/login"} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-primary hover:text-gold hover:bg-cream rounded-md text-base font-medium flex justify-between">
                Cart
                <span className="bg-gold text-white px-2 py-0.5 rounded-full text-xs">{cartItemsCount}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
