import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext.jsx';
import cart_icon from '../assets/cart_icon.svg'
import { Link } from 'react-router-dom';

const BestSeller = () => {
  const { dummyProducts, addToCart } = useContext(ShopContext);

  return (
    <section className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-12'>
      <div className='flex items-center justify-between mb-8'>
        <h2 className='text-2xl font-extrabold text-gray-900 tracking-tight'>
          Best Sellers
        </h2>
        <Link to='/allproduct' className='text-sm font-semibold text-green-600 hover:text-green-700 transition-colors'>
          View All
        </Link>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
        {dummyProducts.slice(0, 5).map((item, index) => (
          <Link 
            to={`/product/${item._id}`}
            key={index}
            className="group bg-white border border-gray-100 p-4 rounded-xl shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-300"
          >
            {/* Product Image Wrapper */}
            <div className='relative overflow-hidden rounded-lg bg-gray-50 mb-4'>
              <img 
                src={Array.isArray(item.image) ? item.image[0] : item.image} 
                alt={item.name} 
                className="w-full h-40 object-contain p-2 group-hover:scale-110 transition-transform duration-500"
              />
              <span className='absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded'>
                {Math.round(((item.price - item.offerPrice)/item.price)*100)}% OFF
              </span>
            </div>

            {/* Product Info */}
            <div className='flex flex-col flex-1 text-left'>
              <span className='text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider'>
                {item.category}
              </span>
              <h3 className="text-sm font-bold text-gray-800 line-clamp-1 mb-2 group-hover:text-green-600 transition-colors">
                {item.name}
              </h3>

              {/* Rating Placeholder */}
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`w-3 h-3 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Price and Action */}
              <div className='flex items-center justify-between mt-auto'>
                <div className='flex flex-col'>
                  <span className='text-lg font-extrabold text-gray-900'>₹{item.offerPrice}</span>
                  <span className='text-[11px] text-gray-400 line-through font-medium'>₹{item.price}</span>
                </div>
                
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(item._id);
                  }}
                  className='bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95 z-20'
                >
                  <img src={cart_icon} className='w-5 h-5 invert' alt="Add" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default BestSeller;
