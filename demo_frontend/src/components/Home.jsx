import React from 'react'
import './Home.css'
import MyCarousel from './compos/MyCarousel'
import Cards from './compos/Cards'
import Customgift from './compos/customgift'
import Gridwmk from './compos/Gridwmk'
import Wmk from './compos/Wmk'
import Rakhiscroll from './compos/Rakhiscroll'
import Review from './compos/Review'



const Home = () => {
  return (
    <>
    
    <MyCarousel/>
    <Cards/>
    <Customgift/>
    <Gridwmk/>
    <Wmk/>
    <Rakhiscroll/>
    <Review/>
    </>
  )
}

export default Home