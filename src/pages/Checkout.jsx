import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const total = getCartTotal();
  const finalTotal = total + total * 0.18;

  if (cart.length === 0 && !orderSuccess) {
    navigate('/shop');
    return null;
  }

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Mock processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderSuccess(true);
      
      // Save order
      const newOrder = {
        id: `#ORD-${Math.floor(Math.random() * 10000)}`,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        total: finalTotal.toFixed(2),
        status: 'Processing',
        items: cart.length
      };
      addOrder(newOrder);
      clearCart();
      
      toast.success("Payment successful!");
    }, 2000);
  };

  if (orderSuccess) {
    return (
      <div className="bg-cream min-h-screen py-20 flex flex-col items-center justify-center">
        <div className="bg-green-100 p-6 rounded-full mb-8">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <h2 className="text-3xl font-serif text-primary mb-4">Order Confirmed!</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          Thank you for your purchase. Your order has been placed successfully and will be shipped soon.
        </p>
        <button 
          onClick={() => {
            navigate('/dashboard');
          }}
          className="btn-primary"
        >
          View Order History
        </button>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif text-primary mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handlePayment} className="space-y-8 bg-white p-8 rounded-2xl shadow-sm">
              
              {/* Shipping Information */}
              <div>
                <h2 className="text-xl font-semibold mb-4 text-primary">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" required className="input-field" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" required className="input-field" placeholder="Doe" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input type="text" required className="input-field" placeholder="123 Main St" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input type="text" required className="input-field" placeholder="New York" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                    <input type="text" required className="input-field" placeholder="10001" />
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h2 className="text-xl font-semibold mb-4 text-primary">Payment Details</h2>
                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 mb-4 flex items-center space-x-3">
                  <CreditCard className="text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">Credit / Debit Card (Mock)</span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input type="text" required className="input-field font-mono" placeholder="0000 0000 0000 0000" maxLength="19" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input type="text" required className="input-field font-mono" placeholder="MM/YY" maxLength="5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input type="text" required className="input-field font-mono" placeholder="123" maxLength="3" />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full btn-primary py-4 text-lg mt-6"
              >
                {isProcessing ? 'Processing...' : `Pay ₹${finalTotal.toFixed(2)}`}
              </button>

            </form>
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
              
              <div className="flow-root mb-6">
                <ul className="-my-4 divide-y divide-gray-200">
                  {cart.map((item) => (
                    <li key={item.id} className="py-4 flex items-center">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="ml-4 flex-1">
                        <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</h3>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-gray-900">₹{item.price * item.quantity}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm text-gray-600">
                  <p>Subtotal</p>
                  <p>₹{total}</p>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <p>Tax (18%)</p>
                  <p>₹{(total * 0.18).toFixed(2)}</p>
                </div>
                <div className="flex justify-between text-base font-bold text-primary mt-2 pt-2 border-t border-gray-200">
                  <p>Total</p>
                  <p>₹{finalTotal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
