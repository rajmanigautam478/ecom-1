import React from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/home'
import AllProduct from './pages/allproduct'
import Login from './pages/Login'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <>
      <ToastContainer position="bottom-right" />
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/allproduct' element={<AllProduct />} />
        <Route path='/login' element={<Login />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/product/:productId' element={<ProductDetail />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
