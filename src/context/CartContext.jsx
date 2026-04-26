import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const CartContext = createContext();

const mapCartItem = (item) => ({
  id: item.productId,
  name: item.productName,
  image: item.productImage,
  price: item.unitPrice,
  quantity: item.quantity,
  cartItemId: item.id,
  sku: item.productSku,
  subTotal: item.subTotal,
  availableStock: item.availableStock,
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchCart = async () => {
      if (user && user.id) {
        try {
          const response = await api.get(`/api/cart/${user.id}`);
          if (response.data && response.data.data && response.data.data.items) {
             setCart(response.data.data.items.map(mapCartItem));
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
      const response = await api.post('/api/cart/items', { productId: product.id, quantity: 1 });
      // toast.success("Added to cart");
      if (response.data && response.data.data && response.data.data.items) {
        setCart(response.data.data.items.map(mapCartItem));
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
         const response = await api.delete(`/api/cart/${user.id}/items/${item.cartItemId}`);
         if (response.data?.data?.items) {
           setCart(response.data.data.items.map(mapCartItem));
         } else {
           setCart(prev => prev.filter(i => i.id !== productId));
         }
         toast.success("Removed from cart");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateQuantity = async (productId, amount) => {
    if(!user) return;
    try {
       let response;
       if (amount > 0) {
         response = await api.patch(`/api/cart/${user.id}/products/${productId}/increment?quantity=${amount}`);
       } else {
         response = await api.patch(`/api/cart/${user.id}/products/${productId}/decrement?quantity=${Math.abs(amount)}`);
       }

       if (response?.data?.data?.items) {
         setCart(response.data.data.items.map(mapCartItem));
       }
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
