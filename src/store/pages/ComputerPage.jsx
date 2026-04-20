import React from 'react'
import { computerData } from '../data/computers'
import Navbar from '../components/Navbar'
import Footer from '../components/footer'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function ComputerPage() {
    const[selectedProduct,setSelectedProduct]=useState([]);
    const brands = [...new Set(computerData.map(item => item.company))];
   
      function titleChange(company){
   
         if(selectedProduct.includes(company)){
            setSelectedProduct(selectedProduct.filter(item=>item !== company))
         }else{
            setSelectedProduct([...selectedProduct,company])
         }
   
      }
      const filteredProduct=selectedProduct.length==0?computerData:computerData.filter(prod=>selectedProduct.includes(prod.company))

   return (
      <>
         <Navbar />

         <div className="main-content">
            <div className='pro-filter'>
                           {
                              brands.map((prod,index) => {
                                 return (
                                    <div key={index}>
                                       <label>
                                          <input type="checkbox"
                                          checked={selectedProduct.includes(prod)}
                                          onChange={()=>titleChange(prod)}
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
                  <h3>Computers</h3>
               </div>
               <div className='prodcontainer'>
                  {
                     filteredProduct.map((item, index) =>
                        <div key={index} className='imageBox'>
                           <Link to={`/computers/${item.id}`}><img src={item.image} alt="image" /></Link>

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

export default ComputerPage
