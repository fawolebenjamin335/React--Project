import react from 'react'
import { Outlet } from 'react-router-dom'
import FeaturedProducts from '../components/FeaturedProducts'
import Hero from './Hero'
import WhyChooseUs from '../components/WhyUs'
import Category from '../components/Category'

const Home = () => {
  return (
    <div>
      
      <Outlet />
      <Hero/>
      <FeaturedProducts/>
      <WhyChooseUs />
      <Category/>
      
        
      
    </div>
  )
}

export default Home
