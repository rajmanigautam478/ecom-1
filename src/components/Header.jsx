import React, { useContext } from 'react'
import logo from '../assets/logo.svg'
import search_icon from '../assets/search_icon.svg'
import cart_icon from '../assets/cart_icon.svg'
import { Link, useNavigate, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Header = () => {
  const { search, setSearch, getCartCount, token, logout } = useContext(ShopContext);
  const navigate = useNavigate();

  return (
    <nav className='w-full bg-white border-b border-gray-100 sticky top-0 z-50 py-3'>
      <div className='max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4'>
        
        {/* Logo */}
        <Link to='/' className='flex-shrink-0'>
          <img src={logo} alt="Grocers Logo" className="w-28 sm:w-32" />
        </Link>

        {/* Navigation Links - Desktop */}
        <div className='hidden md:flex items-center gap-8'>
          <NavLink to="/" className={({isActive}) => `text-sm font-medium transition-colors hover:text-green-600 ${isActive ? 'text-green-600' : 'text-gray-600'}`}>
            Home
          </NavLink>
          <NavLink to="/allproduct" className={({isActive}) => `text-sm font-medium transition-colors hover:text-green-600 ${isActive ? 'text-green-600' : 'text-gray-600'}`}>
            All Products
          </NavLink>
          <button className='text-sm font-medium text-gray-600 hover:text-green-600 transition-colors'>
            Become a Seller
          </button>
        </div>

        {/* Search Bar */}
        <div className='flex-1 max-w-md hidden sm:block relative'>
          <input 
            type="text" 
            placeholder='Search for products...' 
            value={search} 
            onChange={(e) => {
              setSearch(e.target.value);
              if (e.target.value) navigate('/allproduct');
            }}
            className='w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block pl-4 pr-10 py-2.5 outline-none transition-all'
          />
          <div className='absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none'>
            <img src={search_icon} alt="Search" className='w-4 h-4 opacity-50' />
          </div>
        </div>

        {/* Right Actions */}
        <div className='flex items-center gap-5'>
          
          <Link to='/cart' className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
            <img src={cart_icon} alt="Cart" className="w-6 h-6" />
            {getCartCount() > 0 && (
              <span className="absolute top-0 right-0 bg-green-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {getCartCount()}
              </span>
            )}
          </Link>

          {token ? (
            <button 
              onClick={logout}
              className='hidden sm:block bg-red-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-red-600 transition-all shadow-sm hover:shadow-md'
            >
              Logout
            </button>
          ) : (
            <Link to='/login' className='hidden sm:block bg-green-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-green-700 transition-all shadow-sm hover:shadow-md' >
              Login
            </Link>
          )}
          
          {/* Mobile Menu Icon (Placeholder for now) */}
          <button className='md:hidden p-2 text-gray-600'>
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Header
