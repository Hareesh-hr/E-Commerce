import React from 'react'
import Mobile from './Mobile'
import Ac from './Ac'
import Books from './Books'
import Computer from './Computer'
import Fridge from './Fridge'
import Furniture from './Furniture'
import Kitchen from './Kitchen'
import Men from './Men'
import ProData from './ProData'
import Speaker from './Speaker'
import Tv from './Tv'
import Watch from './Watch'
import Woman from './Woman'
import Footer from './footer'

const Products = () => {
  return (
    <div className='main-container'>
      <Mobile/>
      <Ac/>
      <Books/>
      <Computer/>
      <Fridge/>
      <Furniture/>
      <Kitchen/>
      <Men/>
      <ProData/>
      <Speaker/>
      <Tv/>
      <Watch/>
      <Woman/>
        <Footer/>
    </div>
  )
}

export default Products
