import React from 'react'

const Newslatter2 = () => {
  return (
    <section className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12'>
      <div className="relative bg-green-600 rounded-[2.5rem] py-16 px-8 sm:px-16 overflow-hidden shadow-2xl">
        
        {/* Background Decorative Elements */}
        <div className='absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl'></div>
        <div className='absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full -ml-32 -mb-32 blur-3xl'></div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
          
          <span className='bg-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm'>
            Stay Updated
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
            Never Miss a Fresh Deal!
          </h2>

          <p className="text-green-50 text-base sm:text-lg mb-10 font-medium opacity-90">
            Subscribe to our newsletter and get exclusive offers, healthy tips, and early access to fresh arrivals.
          </p>

          <form className="w-full flex flex-col sm:flex-row items-center gap-3 p-2 bg-white rounded-2xl shadow-lg group focus-within:ring-4 focus-within:ring-white/20 transition-all">
            <div className='flex-1 flex items-center w-full pl-4'>
               <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
               <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-3.5 outline-none text-gray-700 font-medium placeholder:text-gray-400 text-sm sm:text-base"
                required
              />
            </div>

            <button className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white text-sm sm:text-base font-bold rounded-xl hover:bg-gray-800 transition-all active:scale-[0.98] shadow-md hover:shadow-xl">
              Subscribe Now
            </button>
          </form>

          <p className='mt-6 text-[11px] text-green-100/60 font-medium tracking-wide'>
            NO SPAM. ONLY FRESH UPDATES. UNSUBSCRIBE ANYTIME.
          </p>

        </div>
      </div>
    </section>
  )
}

export default Newslatter2
