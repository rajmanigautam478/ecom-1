import React from 'react'
import { categories } from "../assets/assets.js";
import { useNavigate } from 'react-router-dom';

const Categery = () => {
  const navigate = useNavigate();

  return (
    <section className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-16'>
      <div className='flex items-center justify-between mb-8'>
        <h2 className='text-2xl font-extrabold text-gray-900 tracking-tight'>
          Shop by Categories
        </h2>
        <button onClick={() => navigate('/allproduct')} className='text-sm font-semibold text-green-600 hover:text-green-700 transition-colors'>
          View All
        </button>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6'>
        {categories.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate('/allproduct')}
            className="group flex flex-col items-center p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            style={{ backgroundColor: item.bgColor }}
          >
            <div className='bg-white/40 p-3 rounded-full mb-4 group-hover:bg-white transition-colors duration-300'>
               <img src={item.image} alt={item.text} className='w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-500' />
            </div>

            <p className='text-sm font-bold text-gray-800 tracking-tight group-hover:text-green-700 transition-colors'>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categery
