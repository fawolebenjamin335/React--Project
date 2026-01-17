import react from 'react'
import { Outlet } from 'react-router-dom'
import FeaturedProducts from '../components/FeaturedProducts'
import Hero from './Hero'
import WhyChooseUs from '../components/WhyUs'
import Category from '../components/Category'
import  Testimoiea from '../components/Testimoiea'

const Home = () => {
  return (
    <div>
      
      <Outlet />
      <Hero/>
      <FeaturedProducts/>
      <WhyChooseUs />
      <Category/>
      <Testimoiea />
    
      
        
      
    </div>
  )
}

export default Home
