import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchCart = async () => {
      if (user && user.id) {
        try {
          const response = await api.get(`/api/cart/${user.id}`);
          if (response.data && response.data.data && response.data.data.items) {
             setCart(response.data.data.items.map(i => ({...i.product, cartItemId: i.id, quantity: i.quantity})));
          }
        } catch (error) {
          console.error("Failed to fetch cart", error);
        }
      } else {
        setCart([]);
      }
    };
    fetchCart();
  }, [user]);

  const addToCart = async (product) => {
    if (!user) {
      toast.error("Please login to add items to cart");
      return;
    }
    try {
      await api.post('/api/cart/items', { productId: product.id, quantity: 1 });
      toast.success("Added to cart");
      
      const response = await api.get(`/api/cart/${user.id}`);
      if (response.data && response.data.data && response.data.data.items) {
        setCart(response.data.data.items.map(i => ({...i.product, cartItemId: i.id, quantity: i.quantity})));
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to cart");
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) return;
    try {
      const item = cart.find(i => i.id === productId);
      if(item && item.cartItemId) {
         await api.delete(`/api/cart/${user.id}/items/${item.cartItemId}`);
         setCart(prev => prev.filter(i => i.id !== productId));
         toast.success("Removed from cart");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateQuantity = async (productId, amount) => {
    if(!user) return;
    try {
       if (amount > 0) {
         await api.patch(`/api/cart/${user.id}/products/${productId}/increment?quantity=${amount}`);
       } else {
         await api.patch(`/api/cart/${user.id}/products/${productId}/decrement?quantity=${Math.abs(amount)}`);
       }
       
       setCart(prev => prev.map(item => {
         if (item.id === productId) {
           const newQ = item.quantity + amount;
           return { ...item, quantity: newQ > 0 ? newQ : 1 };
         }
         return item;
       }));
    } catch (error) {
      console.error(error);
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price || 0) * item.quantity, 0);
  };

  const clearCart = async () => {
    if(!user) return;
    try {
      await api.delete(`/api/cart/${user.id}/clear`);
      setCart([]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, getCartTotal, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
