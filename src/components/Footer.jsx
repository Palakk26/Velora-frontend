import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Camera, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div>
            <Link to="/" className="text-3xl font-serif font-bold text-gold flex flex-col mb-6 inline-block">
              <span className="tracking-widest">VELORA</span>
              <span className="text-[10px] tracking-widest text-cream font-sans uppercase">Gift Shop</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              Curated premium gifts for every occasion. Making your special moments unforgettable with personalized touches.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-gray-400 hover:text-gold transition-colors text-sm">Shop All</Link></li>
              <li><Link to="/shop?category=birthday" className="text-gray-400 hover:text-gold transition-colors text-sm">Birthday Gifts</Link></li>
              <li><Link to="/shop?category=anniversary" className="text-gray-400 hover:text-gold transition-colors text-sm">Anniversary Gifts</Link></li>
              <li><Link to="/shop?category=personalized" className="text-gray-400 hover:text-gold transition-colors text-sm">Personalized</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-gold transition-colors text-sm">My Account</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Customer Service</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Track Order</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Shipping & Returns</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123 Gifting Boulevard, Premium District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-gray-400 text-sm">support@velora.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Velora Gift Shop. All rights reserved.
          </p>
          <div className="flex space-x-4">
            {/* Mock Payment Icons */}
            <div className="bg-white/10 px-3 py-1 rounded text-xs text-gray-400">Visa</div>
            <div className="bg-white/10 px-3 py-1 rounded text-xs text-gray-400">MasterCard</div>
            <div className="bg-white/10 px-3 py-1 rounded text-xs text-gray-400">Amex</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
