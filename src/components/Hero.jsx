import React from 'react'
import mainbanner from '../assets/main_banner_bg.png'
import arrow from '../assets/white_arrow_icon.svg'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-10'>
      <div
        className='relative overflow-hidden h-[320px] sm:h-[420px] lg:h-[480px] flex items-center bg-cover bg-center bg-no-repeat rounded-2xl shadow-sm'
        style={{ backgroundImage: `url(${mainbanner})` }}
      >
        {/* Overlay for better text readability if needed (optional) */}
        {/* <div className='absolute inset-0 bg-black/5'></div> */}

        <div className='relative z-10 pl-8 sm:pl-16 max-w-[500px]'>
          
          <span className='inline-block text-green-700 bg-green-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4'>
            Exclusive Offers
          </span>

          <h1 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900'>
            Freshness You Can <br />
            <span className='text-green-600'>Trust</span>, Savings You <br />
            Will <span className='text-green-600'>Love</span>!
          </h1>

          <p className='mt-4 text-gray-600 text-sm sm:text-base max-w-[400px] font-medium leading-relaxed'>
            Order your daily essentials from the comfort of your home. Fresh vegetables, fruits, and more delivered to your doorstep.
          </p>

          <div className='flex items-center gap-4 mt-8'>
            <Link to='/allproduct' className='bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-lg text-sm font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5'>
              Shop Now
            </Link>

            <Link to='/allproduct' className='flex items-center gap-2 text-gray-800 font-bold hover:text-green-600 transition-all text-sm group'>
              Explore Categories
              <div className='bg-gray-100 p-2 rounded-full group-hover:bg-green-100 transition-colors'>
                 <img src={arrow} alt="" className='w-3 h-3 grayscale brightness-0 group-hover:brightness-100 group-hover:grayscale-0' />
              </div>
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
