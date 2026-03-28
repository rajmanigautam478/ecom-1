import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cartItems, dummyProducts, removeFromCart, addToCart } = useContext(ShopContext);

  const cartData = Object.keys(cartItems).map(id => {
    const product = dummyProducts.find(p => p._id === id);
    return { ...product, quantity: cartItems[id] };
  }).filter(p => p._id);

  const totalAmount = cartData.reduce((acc, item) => acc + (item.offerPrice * item.quantity), 0);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[60vh]">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Shopping Cart</h1>

      {cartData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-gray-200">
           <div className="bg-gray-50 p-6 rounded-full mb-6">
              <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
           </div>
           <p className="text-2xl font-bold text-gray-800">Your cart is empty</p>
           <p className="text-gray-500 mt-2 mb-8">Looks like you haven't added anything to your cart yet.</p>
           <Link to="/allproduct" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">
              Start Shopping
           </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartData.map((product) => (
              <div key={product._id} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-24 h-24 bg-gray-50 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
                   <img 
                    src={Array.isArray(product.image) ? product.image[0] : product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-2"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">{product.category}</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1">{product.name}</h3>
                  <div className="flex items-center justify-center sm:justify-start gap-3 mt-2">
                    <span className="text-xl font-extrabold text-gray-900">₹{product.offerPrice}</span>
                    <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-xl">
                   <button onClick={() => removeFromCart(product._id)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 text-gray-600 hover:text-red-500 transition-colors font-bold">-</button>
                   <span className="font-bold text-gray-800 w-4 text-center">{product.quantity}</span>
                   <button onClick={() => addToCart(product._id)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100 text-gray-600 hover:text-green-600 transition-colors font-bold">+</button>
                </div>

                <div className="text-right">
                  <p className="text-lg font-extrabold text-gray-900">₹{product.offerPrice * product.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">₹{totalAmount}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Discount</span>
                  <span className="text-red-500 font-bold">- ₹0</span>
                </div>
                <div className="pt-4 border-t flex justify-between text-gray-900 text-xl font-extrabold">
                  <span>Total</span>
                  <span className="text-green-600">₹{totalAmount}</span>
                </div>
              </div>

              <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]">
                Proceed to Checkout
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400 font-medium uppercase tracking-wider">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                Secure Checkout
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
