import React from 'react'
import { kitchenData } from '../data/kitchen'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function KitchenPage() {

    const[selectedProduct,setSelectedProduct]=useState([]);
             const brands = [...new Set(kitchenData.map(item => item.brand))];
            
               function brandChange(brand){
            
                  if(selectedProduct.includes(brand)){
                     setSelectedProduct(selectedProduct.filter(item=>item !== brand))
                  }else{
                     setSelectedProduct([...selectedProduct,brand])
                  }
            
               }
               const filteredProduct=selectedProduct.length==0?kitchenData:kitchenData.filter(prod=>selectedProduct.includes(prod.brand))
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
                  <h3>Kitchen</h3>
               </div>
               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/kitchen/${item.id}`}><img src={item.image} alt="image" /></Link>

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

export default KitchenPage
