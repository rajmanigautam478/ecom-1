import React from 'react'
import logo from '../assets/logo.svg'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='bg-white border-t border-gray-100 pt-16 pb-8 mt-20'>
      <div className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
          
          {/* Brand Info */}
          <div className='space-y-6'>
            <img src={logo} alt="Grocers Logo" className="w-32" />
            <p className='text-gray-500 text-sm leading-relaxed'>
              Your one-stop shop for fresh groceries and daily essentials. Delivered with care to your doorstep.
            </p>
            <div className='flex items-center gap-4'>
               {/* Social Icons Placeholder */}
               <div className='w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-600 hover:bg-green-50 transition-all cursor-pointer'>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
               </div>
               <div className='w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-600 hover:bg-green-50 transition-all cursor-pointer'>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.337 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.28.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.337-2.618-6.78-6.98-6.98-1.281-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
               </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-gray-900 font-bold mb-6'>Quick Links</h4>
            <ul className='space-y-4'>
              <li><Link to="/" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Home</Link></li>
              <li><Link to="/allproduct" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>All Products</Link></li>
              <li><Link to="/cart" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Cart</Link></li>
              <li><Link to="/login" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Login</Link></li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h4 className='text-gray-900 font-bold mb-6'>Help & Support</h4>
            <ul className='space-y-4'>
              <li><a href="#" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Delivery Information</a></li>
              <li><a href="#" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Privacy Policy</a></li>
              <li><a href="#" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Terms & Conditions</a></li>
              <li><a href="#" className='text-gray-500 text-sm hover:text-green-600 transition-colors font-medium'>Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className='space-y-6'>
            <h4 className='text-gray-900 font-bold mb-6'>Contact Info</h4>
            <div className='flex flex-col space-y-4'>
              <div className='flex items-start gap-3'>
                <div className='bg-green-50 p-2 rounded-lg'>
                   <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <p className='text-gray-500 text-sm font-medium'>123 Grocery Lane, Fresh City, FC 45678</p>
              </div>
              <div className='flex items-start gap-3'>
                <div className='bg-green-50 p-2 rounded-lg'>
                   <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <p className='text-gray-500 text-sm font-medium'>+1 (123) 456-7890</p>
              </div>
            </div>
          </div>

        </div>

        <div className='mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4'>
          <p className='text-gray-400 text-xs font-medium uppercase tracking-widest'>
            &copy; 2026 Grocers Inc. All rights reserved.
          </p>
          <div className='flex items-center gap-6'>
             <img src="https://img.icons8.com/color/48/000000/visa.png" className='h-6 opacity-60 grayscale hover:grayscale-0 transition-all cursor-pointer' alt="Visa" />
             <img src="https://img.icons8.com/color/48/000000/mastercard.png" className='h-6 opacity-60 grayscale hover:grayscale-0 transition-all cursor-pointer' alt="Mastercard" />
             <img src="https://img.icons8.com/color/48/000000/paypal.png" className='h-6 opacity-60 grayscale hover:grayscale-0 transition-all cursor-pointer' alt="Paypal" />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
