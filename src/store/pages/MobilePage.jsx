import React from 'react'
import { mobileData } from '../data/mobiles'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function MobilePage() {
   const[selectedProduct,setSelectedProduct]=useState([]);
                const brands = [...new Set(mobileData.map(item => item.company))];
               
                  function brandChange(company){
               
                     if(selectedProduct.includes(company)){
                        setSelectedProduct(selectedProduct.filter(item=>item !== company))
                     }else{
                        setSelectedProduct([...selectedProduct,company])
                     }
               
                  }
                  const filteredProduct=selectedProduct.length==0?mobileData:mobileData.filter(prod=>selectedProduct.includes(prod.company))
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
                  <h3>Mobiles</h3>
               </div>
               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/mobiles/${item.id}`}> <img src={item.image} alt="image" /></Link>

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

export default MobilePage
