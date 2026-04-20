import React, { useState } from 'react'
import { acData } from '../data/ac'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'

function  AcPage() {
   const [selectedProduct,setSelectedProduct]=useState([]);

   function companyHandler(comp){
      if(selectedProduct.includes(comp)){
         setSelectedProduct(selectedProduct.filter(item=>item !== comp))
      }else{
         setSelectedProduct([...selectedProduct,comp])
      }
   }
    const filteredProduct = selectedProduct.length===0?
           acData : acData.filter((prod)=>selectedProduct.includes(prod.company))
   return (
      <>
         <Navbar />

         <div className="main-content">

            <div className='pro-filter'>
               {
                  acData.map((ac,index)=>{
                     return(
                        <div key={index}>
                           <label>
                              <input type="checkbox" 
                              checked={selectedProduct.includes(ac.company)}
                              onChange={()=>companyHandler(ac.company)}
                              />
                              {ac.company}
                              
                           </label>
                        </div>
                     )
                  })
               }
            </div>

            <div className='check-products'>
               
               <div className='prod-title'>
                  <h3>Ac's</h3>
               </div>

               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/ac/${item.id}`}>
                            <img src={item.image} alt="image" />
                            </Link>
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

export default AcPage
