import React from 'react'
import { watchData } from '../data/watch'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const WatchPage = () => {
   const[selectedProduct,setSelectedProduct]=useState([]);
                const brands = [...new Set(watchData.map(item => item.brand))];
               
                  function brandChange(brand){
               
                     if(selectedProduct.includes(brand)){
                        setSelectedProduct(selectedProduct.filter(item=>item !== brand))
                     }else{
                        setSelectedProduct([...selectedProduct,brand])
                     }
               
                  }
                  const filteredProduct=selectedProduct.length==0?watchData:watchData.filter(prod=>selectedProduct.includes(prod.brand))
   return (
      <>
         <Navbar />

         <div className="main-content">
            <div className='pro-filter'>
               {
                  brands.map((prod, index) => {
                     return (
                        <div key={index}>
                           <label>
                              <input type="checkbox" 
                               checked={selectedProduct.includes(prod)}
                               onChange={()=>brandChange(prod)}
                              />
                              {prod}
                           </label>
                        </div>
                     )
                  })
               }
            </div>
            <div className='check-products'>
            
               <div className='prod-title'>
                  <h3>Watches</h3>
               </div>
               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/watches/${item.id}`}> <img src={item.image} alt="image" /></Link>

                           <div className='prodPage-title'>
                              {item.product},{item.price}
                           </div>
                        </div>
                     )
                  }
               </div>
            </div>
         </div>

      </>
   )
}

export default WatchPage
