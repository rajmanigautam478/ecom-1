import React from 'react'
import Hero from '../components/Hero'
import Categery from '../components/Categery'
import BestSeller from '../components/BestSeller'
import Newslatter from '../components/Newslatter'
import Newslatter2 from '../components/Newslatter2'

const Home = () => {
  return (
    <main>   
      <Hero /> 
      <Categery />
      <BestSeller />
      <Newslatter />
      <Newslatter2 />
    </main>
  )
}

export default Home
