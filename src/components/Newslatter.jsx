import React from 'react'
import bottom from '../assets/bottom_banner_image.png'
import { features } from '../assets/assets.js'

const Newslatter = () => {
  return (
    <section className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24'>
      <div className='flex flex-col lg:flex-row items-center gap-16'>
        
        {/* Left Side Image */}
        <div className='w-full lg:w-1/2 relative group'>
          <div className='absolute -inset-4 bg-green-100 rounded-3xl -z-10 transform -rotate-3 transition-transform group-hover:rotate-0 duration-500'></div>
          <img 
            src={bottom} 
            alt="Fresh Groceries" 
            className="w-full h-[400px] object-cover rounded-2xl shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>

        {/* Right Side Features */}
        <div className='w-full lg:w-1/2'>
          <div className='mb-10'>
             <span className='text-green-600 font-bold uppercase tracking-widest text-xs'>Why Choose Us</span>
             <h2 className='text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 tracking-tight'>
               We Provide The Best Quality <br className='hidden sm:block' /> Grocery For You
             </h2>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-8'>
            {features.map((item, index) => (
              <div 
                key={index} 
                className='flex items-start gap-4 group p-2 hover:bg-gray-50 rounded-xl transition-all duration-300'
              >
                {/* Icon Wrapper */}
                <div className='bg-green-50 p-3 rounded-xl group-hover:bg-green-600 transition-colors duration-300'>
                  <img 
                    src={item.icon} 
                    alt={item.title} 
                    className="w-6 h-6 group-hover:invert transition-all duration-300"
                  />
                </div>

                {/* Text Info */}
                <div>
                  <h3 className="font-bold text-gray-800 text-lg group-hover:text-green-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Newslatter
