import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import cart_icon from '../assets/cart_icon.svg'

const ProductDetail = () => {
  const { productId } = useParams();
  const { dummyProducts, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [mainImage, setMainImage] = useState('');

  const fetchProductData = async () => {
    const product = dummyProducts.find(item => item._id === productId);
    if (product) {
      setProductData(product);
      setMainImage(Array.isArray(product.image) ? product.image[0] : product.image);
    }
  }

  useEffect(() => {
    fetchProductData();
    window.scrollTo(0,0);
  }, [productId, dummyProducts])

  if (!productData) {
    return <div className='min-h-[60vh] flex items-center justify-center font-bold text-gray-400'>Loading Product...</div>
  }

  return (
    <div className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12'>
      <div className='flex flex-col lg:flex-row gap-12'>
        
        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse sm:flex-row gap-4'>
           {/* Thumbnail List */}
           <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full gap-3'>
              {Array.isArray(productData.image) && productData.image.map((item, index) => (
                <img 
                  key={index} 
                  src={item} 
                  onClick={() => setMainImage(item)}
                  className={`w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer rounded-xl border-2 transition-all p-1 bg-gray-50 ${mainImage === item ? 'border-green-600' : 'border-transparent'}`} 
                  alt="" 
                />
              ))}
           </div>

           {/* Main Image */}
           <div className='w-full sm:w-[80%] bg-gray-50 rounded-2xl p-6 flex items-center justify-center shadow-sm'>
              <img src={mainImage} className='w-full h-auto max-h-[500px] object-contain transform hover:scale-105 transition-transform duration-500' alt="" />
           </div>
        </div>

        {/* Product Details */}
        <div className='flex-1 py-4'>
            <span className='inline-block text-green-700 bg-green-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4'>
              {productData.category}
            </span>
            <h1 className='text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight'>{productData.name}</h1>
            
            {/* Rating */}
            <div className='flex items-center gap-1 mb-6'>
                {[1, 2, 3, 4, 5].map(star => (
                   <svg key={star} className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                   </svg>
                ))}
                <p className='pl-2 text-sm text-gray-400 font-medium'>(122 customer reviews)</p>
            </div>

            {/* Price */}
            <div className='flex items-center gap-4 mb-8'>
                <p className='text-4xl font-extrabold text-green-600'>₹{productData.offerPrice}</p>
                <p className='text-xl text-gray-400 line-through font-bold'>₹{productData.price}</p>
                <span className='bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg'>
                  {Math.round(((productData.price - productData.offerPrice)/productData.price)*100)}% OFF
                </span>
            </div>

            <p className='text-gray-600 text-base leading-relaxed mb-8 font-medium'>
              {Array.isArray(productData.description) ? productData.description.join('. ') : productData.description}
            </p>

            <div className='flex flex-col sm:flex-row gap-4 mb-10'>
                <button 
                  onClick={() => addToCart(productData._id)}
                  className='flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold text-sm uppercase tracking-widest hover:bg-green-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-3'
                >
                  <img src={cart_icon} className='w-5 h-5 invert' alt="" />
                  Add To Cart
                </button>
                <button className='flex-1 bg-gray-900 text-white py-4 rounded-xl font-extrabold text-sm uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98]'>
                  Buy Now
                </button>
            </div>

            {/* Features */}
            <div className='grid grid-cols-2 gap-4 border-t pt-8'>
               <div className='flex items-center gap-3 text-sm font-bold text-gray-700'>
                  <div className='bg-green-50 p-2 rounded-full'><svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg></div>
                  100% Original product
               </div>
               <div className='flex items-center gap-3 text-sm font-bold text-gray-700'>
                  <div className='bg-green-50 p-2 rounded-full'><svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg></div>
                  Cash on delivery available
               </div>
               <div className='flex items-center gap-3 text-sm font-bold text-gray-700'>
                  <div className='bg-green-50 p-2 rounded-full'><svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg></div>
                  Easy return and exchange
               </div>
            </div>
        </div>
      </div>

      {/* Description & Reviews Tabs (Simplified) */}
      <div className='mt-20'>
        <div className='flex border-b border-gray-100'>
           <p className='border-b-2 border-green-600 px-8 py-4 text-sm font-extrabold text-gray-900 cursor-pointer'>Description</p>
           <p className='px-8 py-4 text-sm font-bold text-gray-400 cursor-pointer hover:text-gray-600 transition-colors'>Reviews (122)</p>
        </div>
        <div className='py-8 text-gray-500 text-sm leading-relaxed space-y-4 font-medium'>
            <p>An e-commerce website is an online platform that facilitates the buying and selling of goods or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
            <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
